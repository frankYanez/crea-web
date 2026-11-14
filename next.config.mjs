/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site is deployed to shared hosting (no Node runtime). Output goes to ./out
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
