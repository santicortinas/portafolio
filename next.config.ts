import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  redirects: async () => [
    { source: "/", has: [{ type: "header", key: "accept-language", value: "(?:en|EN).*" }], destination: "/en", permanent: false },
    { source: "/", destination: "/es", permanent: false },
  ],
  headers: async () => [{
    source: "/:ruta*",
    headers: [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ],
  }],
};

export default config;
