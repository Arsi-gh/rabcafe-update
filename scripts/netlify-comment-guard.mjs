// Netlify injects a promotional HTML comment right after `<meta charset>` on
// free `.netlify.app` sites at serve time. In a React 19 / Next.js App Router
// page that extra node in <head> breaks document hydration ("Minified React
// error #418"), after which React re-renders <html> and drops the `dark` class
// set by the pre-paint theme script.
//
// `next build` cannot see that comment (it is added by Netlify's edge), so
// this post-build step puts a tiny synchronous script immediately after
// `<meta charset>` in every exported HTML file. It runs before any Next.js
// bundle can hydrate and removes the injected comment node, leaving the DOM
// exactly as React expects it.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');
const MARKER = 'data-netlify-comment-guard';
const CHARSET = '<meta charSet="utf-8"/>';

// The injected comment is wrapped in newlines, so removing only the comment
// node would leave a whitespace text node that React still sees as a mismatch.
// Remove the comment together with the whitespace-only text nodes around it.
const guard =
  `<script ${MARKER}>(function(){` +
  `var h=document.head;if(!h)return;` +
  `var re=/hosted on Netlify/;` +
  `function ws(n){return n&&n.nodeType===3&&!/[^\\s]/.test(n.nodeValue||'');}` +
  `function clean(){for(var n=h.firstChild;n;){var x=n.nextSibling;` +
  `if(n.nodeType===8&&re.test(n.nodeValue||'')){` +
  `if(ws(n.previousSibling))n.previousSibling.remove();` +
  `if(ws(n.nextSibling))n.nextSibling.remove();` +
  `n.remove();}n=x;}}` +
  `clean();` +
  `try{var o=new MutationObserver(clean);o.observe(h,{childList:true});` +
  `setTimeout(function(){o.disconnect();},5000);}catch(e){}` +
  `})();</script>`;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

let count = 0;
for await (const file of htmlFiles(OUT_DIR)) {
  const html = await readFile(file, 'utf8');
  if (html.includes(MARKER)) continue;
  const at = html.indexOf(CHARSET);
  if (at === -1) continue;
  const insertAt = at + CHARSET.length;
  const next = html.slice(0, insertAt) + guard + html.slice(insertAt);
  await writeFile(file, next);
  count += 1;
}

console.log(`netlify-comment-guard: patched ${count} HTML file(s)`);
