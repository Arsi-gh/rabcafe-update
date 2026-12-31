# RÁB CAFÉ — رَّب کافه (rebuild)

Pixel-faithful rebuild of <https://rabcafe.ir/> (`/` and `/menu`) with **Next.js (App Router, plain JavaScript)** and **Tailwind CSS v4**. No TypeScript, no added or changed content; the only additions are the documented UI features below (theme toggle, category sync, item detail modal, back-to-top button).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
# or
npm run build && npm start   # serves the static export from out/ on :3000
```

## Deploy (Netlify)

The site is fully static, so `next.config.mjs` sets `output: 'export'` and `npm run build` writes the deployable site to `out/` (`index.html`, `menu.html`, `_next/`, `images/`, `fonts/`). `netlify.toml` pins the build command (`npm run build`), the publish directory (`out`) and Node 22.

- On Netlify, connect the GitHub repository (`Arsi-gh/rabcafe-update`) so Netlify runs the build. **Do not use drag-and-drop / Netlify Drop on the source folder**: Drop publishes the uploaded files as-is without building, which serves the raw repo (`/package.json` etc.) and makes `/` a 404.
- If the site is already linked to the repo, make sure the build settings are: build command `npm run build`, publish directory `out` (the values in `netlify.toml`), then trigger a new deploy.
- `npm run postbuild` runs `scripts/netlify-comment-guard.mjs`. Netlify adds a promotional HTML comment right after `<meta charset>` on free `.netlify.app` sites at serve time; in a React 19 / Next.js App Router document that extra node in `<head>` breaks hydration (React error #418) and makes the pre-paint `dark` class get dropped. The guard injects a tiny synchronous cleanup script at the start of `<head>` that removes the injected comment (and its surrounding whitespace text node) before Next.js hydrates. Without it the live site looks fine in light mode but logs hydration errors and loses the saved dark theme on reload. Remove this step only if the site moves off Netlify (or onto a custom domain/plan where the comment is not injected).

## Structure

```
public/
  images/            original images (home sections + menu items)
  fonts/             IRANYekanX + Azar (same files the live site uses)
app/
  layout.js        <html lang="fa-ir" dir="rtl">, body classes, global overlays provider
  globals.css      Tailwind v4 entry + @font-face + the original base rules
  page.js          home page (/)
  menu/page.js     menu page (/menu)
src/
  components/
    Header.jsx       hamburger / logo / theme toggle
    Modals.jsx       search panel, side drawer, category bottom sheet, item detail modal + shared state
    MenuNav.jsx      sticky menu nav (back, search, grid button, scroll-spy category row)
    MenuItem.jsx     category heading + clickable menu cards
    Footer.jsx       shared footer
    Icons.jsx        exact SVG icons of the original site
  data/
    menuData.js      13 categories + 83 items (names, prices, options, descriptions, images)
    categoryIcons.js 13 category SVG icons + labels extracted from the original nav markup
  lib/format.js      latin → Persian digit conversion for prices
```

## Fidelity notes

- Every page reuses the original class names, DOM order, text, hrefs, alts and image files. `globals.css` reproduces the original fonts, scrollbar, `.scroll-tag`, `.hidden-overflow` and body rules.
- Overlay behaviour is identical to the original bundle: overlays stay mounted and animate via classes; the search panel focuses its input on open and filters non-category items once the query is longer than 2 characters (`برای جست و جو حداقل ۳ کاراکتر وارد کنید` → results → `محصولی یافت نشد`); the drawer closes via backdrop/X/link click; the bottom sheet closes via backdrop/X and routes to `/menu#<category>`; body gets `hidden-overflow` while any overlay is open.
- Original quirks were kept on purpose: `text-primary-500` (undefined in the original CSS), `target="، blanck"`, the literal `obj` class, Persian digits in prices, duplicated insta tile, etc.
- The original site loads images through Next's image optimizer. Here the untouched source images are served directly, so a handful of pixels differ from re-encoded/resized versions (confirmed by the pixel comparison below).
- Not replicated: the `bprogress` top route-progress bar (a transient overlay from the original setup). With local, instant route transitions it is not observable.

## Header & theme toggle

- The header search button was replaced by a single light/dark theme toggle (sun icon while light is active, moon icon while dark is active). Clicking switches the theme, swaps the icon and persists the choice in `localStorage` (`theme` = `dark` | `light`); a small inline script in `layout.js` applies a saved dark theme before first paint. Other open tabs stay in sync via the `storage` event.
- Search is still reachable from the sticky menu nav on `/menu` (the search overlay itself is unchanged).
- Theme switching is **instant**: there is no color transition, no temporary `theme-transition` class and no icon crossfade/rotate/scale animation. The sun icon is shown in light mode and the moon icon in dark mode via `dark:hidden` / `hidden dark:block`. Body, `html`, pills, sticky nav and the back-to-top button have no color transitions; overlay animations only transition their slide position (`right` / `bottom`) and the search input only transitions its focus shadow, so no element fades colors when the theme changes.
- Menu item photos (and search result thumbnails) get a flat low-opacity dark layer (`bg-black/20`) over the picture, **only in dark mode** (no overlay in light mode, no gradient).
- Dark mode is class-based (`@custom-variant dark` + `dark` on `<html>`) and uses the warm charcoal + coral palette from the reference design (registered as `night-*` / `coral` tokens in `@theme`):
  - page surface `#171615` (`night-950`)
  - nav / top bar `#1d1b1a` (`night-850`), cards & footer panel `#211f1e` (`night-900`)
  - idle pills, chips, inputs, fallback tiles `#292725` (`night-800`)
  - active category pill `#3b2726` (`night-750`) with coral border and coral label
  - borders & dividers `#373330` (`night-700`), fallback tile border `#4e3433` (`night-600`)
  - primary text `#dbd6d0` (`night-300`), muted text `#8c8b8b` (`night-400`), bright text `#f2f2ef` (`night-200`)
  - red accents (prices, squares, icons, slashes) `#d26366` (`coral`)
  - black logo marks inverted, map embed hue-rotated dark, dark scrollbars. Light mode is visually unchanged (except the header icon).

## Category row sync

- Category pill styling: idle pills are soft `zinc-50` pills with a `zinc-200` border, dark label and wine-red icon; the **active pill in light mode is a solid wine-red fill (`#921f1c`) with white label and icon** (per the provided reference). In dark mode the active pill stays warm maroon (`night-750`) with coral border/label/icon. The wine accent is registered as `--color-wine` and also used for the light-theme category icons (nav row and bottom sheet).
- The **bottom sheet (categories modal)** uses the same pill classes. Its button for the currently active category (matching the scroll-spy / selected category, kept in `ModalsProvider`'s `activeCategory`) gets the active style: wine fill + white label/icon in light, maroon + coral in dark, with `aria-current="true"`. So scrolling the menu and reopening the sheet shows where you are, and picking a category moves the highlight.
- The sticky horizontal category row follows the active category both ways:
  - When the user **clicks a category pill** (including a partially clipped one at the edge of the row), the row glides horizontally so that pill is centered in view while the page scrolls to its section. Picking a category in the **bottom sheet** does the same via the shared `selectCategory` state in `ModalsProvider`.
  - When the user **scrolls the page** into another section, the scroll spy updates the active pill and the row glides horizontally to keep it visible (`revealCategory` is a no-op when the pill is already fully inside the row, so it never fights manual row scrolling).
- While the page is gliding to a just-clicked category, that pill stays highlighted (no flicker through intermediate sections); manual wheel/touch/keyboard scrolling or the end of the scroll releases the pin and the spy takes over again.
- `revealCategory` computes the viewport delta between pill and row, so it works with RTL scroll models; it respects `prefers-reduced-motion` (instant jump) and only `scrollBy`s the category row itself.

## Item detail modal

- Every menu card (`MenuItem.jsx`) and every search result is a keyboard-focusable button (`role="button"`, `tabIndex={0}`) that opens an **item detail bottom sheet** (`ItemModal` in `Modals.jsx`), styled after the provided reference: `sm:w-[630px]` centered sheet sliding up from the bottom (300ms `bottom` transition), rounded top corners (`rounded-t-3xl`), dimmed backdrop, and a sticky header with the item name on the right and a close button on the left.
- The body shows a **larger picture** (`size-32 sm:size-44`, rounded, with the same dark-mode-only flat `bg-black/20` overlay as the cards) on the right and the details on the left: bold name, price in wine red/coral, description, and the dashed-leader option list for items with variants. Items without a photo (and without a price) show the enlarged café logo tile.
- State lives in `ModalsProvider` (`displayItem`, `selectedItem`, `openItem`, `closeItem`); the modal stays mounted and keeps its content while sliding out. Opening it closes the search panel / drawer / category sheet, and `/menu` gets `hidden-overflow` while it is open.
- Search result cards also render the option list (variant + price with dashed leader, same styling as the menu cards) for multi-price items — `اسپرسو`, `آمریکانو` and `آیس آمریکانو` have no single `price`, so without it they appeared with no price at all in search.
- Closing works via the X button, the backdrop, or `Escape`; the sheet is `inert` and `aria-hidden` while closed. Focus moves to the close button on open and returns to the triggering card on close when that card is still in the viewport. Clicking a search result closes the search panel and opens the same item modal.

## Back-to-top button

- `src/components/ScrollToTop.jsx` (mounted globally in `layout.js`, so it works on `/` and `/menu`) renders a 44px circular button pinned 20px above the viewport bottom, aligned to the end (left in RTL) edge of the centered page column.
- It only shows up after the page has been scrolled down past `SHOW_AFTER_PX` (320px): it fades/slides/scales in with a 300ms ease-out transition and hides again once back near the top. While hidden it has `opacity: 0`, `pointer-events: none`, `aria-hidden="true"` and `tabIndex={-1}`, so it never intercepts clicks or keyboard focus.
- Clicking it (or Enter/Space when focused) scrolls smoothly to the top. With `prefers-reduced-motion: reduce` it uses `behavior: 'instant'` (because the global `scroll-behavior: smooth` on `<html>` would otherwise animate `auto`) and disables its own transition.
- Styling matches the category pills: light = solid wine `#921f1c` with a white up arrow; dark = maroon `night-750` with coral border and coral arrow; `hover:brightness` and `active:scale-95` provide feedback. `z-30` keeps it beneath the search/side overlays (`z-40`) and bottom sheet (`z-50`).
- The icon is `ArrowUpIcon` (Tabler "arrow-up" outline) added to `Icons.jsx`; accessible name/tooltip is `بازگشت به بالا`.

## Verification (against the live site)

Headless Chrome (Playwright, same viewport / DPR) was used to screenshot both sites and diff them:

| Check | Result |
| --- | --- |
| `/` and `/menu` `scrollHeight` @ 800×600, 700×700, 390×844, 1280×800 | identical |
| `innerText` of both pages | identical |
| Initial viewport screenshots (home/menu, 800×600) | 0 differing pixels |
| Full-page screenshots | ≤ 0.032 % differing pixels (image resampling / glyph antialiasing only) |
| Drawer, search (empty / <3 chars / `لاته` / `شیک` / no match / closed), category sheet, category clicks, hash deep link (`/menu#cake`), nav search | screenshots match within antialiasing noise; states and scroll offsets identical |
| Category → `/menu#id` scroll offsets (`brewed-coffee` 1552, `brunch` 13660, `coffee` 164, `#cake` 10444) | identical |
| History back/forward after category click | back → top, forward → hash target; clicked state differs by 2px scroll rounding (11516 vs 11514) |
