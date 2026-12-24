/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is fully static (two prerendered routes, no server features).
  // Exporting to `out/` lets Netlify host it as a plain static site: no
  // server runtime or Next.js adapter needed.
  output: 'export',
  // Hide the floating dev-tools badge so local dev matches the live site.
  devIndicators: false,
  // Do not generate AGENTS.md / upgrade notes inside the project.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
