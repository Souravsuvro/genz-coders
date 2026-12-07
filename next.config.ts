import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Smaller production responses
  poweredByHeader: false,
  compress: true,

  // Keep typechecking; path is explicit for cache locality
  typescript: {
    tsconfigPath: "./tsconfig.json",
  },

  // Skip ESLint inside `next build` — run `npm run lint` as a separate CI step
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Tree-shake common packages more aggressively
  experimental: {
    optimizePackageImports: ["react", "react-dom"],
  },

  // Drop noisy console.* from production client bundles
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
};

export default nextConfig;
