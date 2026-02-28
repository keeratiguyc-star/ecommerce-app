/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // สำคัญมาก ไม่งั้น build error
  },
};

module.exports = nextConfig;