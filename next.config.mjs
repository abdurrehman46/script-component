/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images : {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
        port: '',
       
      },
    ],
  },
};

export default nextConfig;
