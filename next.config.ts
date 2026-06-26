import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable source maps for Designer Mode correlation
  productionBrowserSourceMaps: true,

  // Dev-preview origins. There's no dev-server preview tunnel yet (only noVNC,
  // which is VM/browser viewing — not this app's preview), and platform CORS is
  // currently wide open, so we leave this UNRESTRICTED for now. When a preview
  // tunnel exists, add its domain here — Next 15 blocks cross-origin dev
  // (HMR / RSC) requests otherwise.
  // TODO: allowedDevOrigins: ["<preview-tunnel-domain>"],

  // Absolutely lenient configuration - never fail builds
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Moved from experimental in Next.js 15+
  outputFileTracingRoot: process.cwd(),

  // Simple image configuration
  images: {
    unoptimized: true,
  },

  // Basic performance settings
  poweredByHeader: false,

  // Flexible iframe embedding
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
    ];
  },
};

export default nextConfig;
