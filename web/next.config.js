/** @type {import('next').NextConfig} */

// iframe 埋め込みを許可するポータルのドメイン
// 追加したい場合はここに 'https://example.com' を足す
const FRAME_ANCESTORS = [
  "'self'",
  'https://iwakuniagripartners.com',
  'https://*.iwakuniagripartners.com',
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // 指定ポータルのドメインからの iframe 埋め込みのみ許可する。
          // X-Frame-Options は frame-ancestors と競合し複数ドメインを表現できないため付与しない。
          {
            key: 'Content-Security-Policy',
            value: `frame-ancestors ${FRAME_ANCESTORS.join(' ')};`,
          },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
