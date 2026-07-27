import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder collage/project imagery from the original Stitch mockup
    // lives on Google's image CDN; swap these out once real assets exist.
    remotePatterns: [new URL("https://lh3.googleusercontent.com/**")],
  },
  turbopack: {
    // A stray lockfile in the home directory otherwise makes Turbopack infer
    // the workspace root as $HOME and try to walk up into ~/Desktop.
    root: path.join(__dirname),
  },
};

export default nextConfig;
