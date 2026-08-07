/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { 
    unoptimized: true 
  },
  // Ensure the base path is correct if your site is in a subfolder
  // basePath: '', 
};

export default nextConfig;