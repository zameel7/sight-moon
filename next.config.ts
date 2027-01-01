import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // The site moved to moon.manyby.one.
        source: "/:path*",
        has: [{ type: "host", value: "moon.zameel7.me" }],
        destination: "https://moon.manyby.one/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
