/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // TypeScript xatolarini e’tiborsiz qoldiradi
  },

  images: {
    domains: ['upload.ustozai-app.uz', 'backend.fati.uz'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'backend.fati.uz',
        port: '',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'backend.fati.uz',
        port: '',
        pathname: '/media/**',
      },
      {
        protocol: 'http',
        hostname: 'backend.fati.uz',
        port: '',
        pathname: '/media/media/**',
      },
      {
        protocol: 'https',
        hostname: 'backend.fati.uz',
        port: '',
        pathname: '/media/media/**',
      },
    ],
  },
};

export default nextConfig;
