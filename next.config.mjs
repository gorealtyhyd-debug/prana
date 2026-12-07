import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `npm run build` writes plain HTML/CSS/JS to ./dist (no Node server needed).
  output: "export",
  distDir: "dist",
  trailingSlash: true,
  images: { unoptimized: true },
  // Pin the project root so a stray lockfile higher up (e.g. D:\bun.lock) isn't picked up.
  turbopack: { root: projectRoot },
};

export default nextConfig;
