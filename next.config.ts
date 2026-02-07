/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // <--- Add this line
  // If you have images, you might also need:
  images: { unoptimized: true } 
};

export default nextConfig;
