import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'api-viz3tqcnyh.vercel.app' },
            { protocol: 'https', hostname: 'cdn2.thecatapi.com' },
            { protocol: 'https', hostname: 'cdn2.thecatapi.com' }
        ],
    },

    async rewrites() {
        return [
            {
                source: '/api/proxy/:path*',
                destination: 'https://api-viz3tqcnyh.vercel.app/api/:path*',
            },
        ];
    },
};

export default nextConfig;