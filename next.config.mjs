/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide the floating dev-tools badge so local dev matches the live site.
  devIndicators: false,
  // Do not generate AGENTS.md / upgrade notes inside the project.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
