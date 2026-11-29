/** @type {import('next').NextConfig} */
// 2026-11-29：このサイトは教材ポータル（tkrsys-contents）の /laws へ移した。
// ここは旧URLを新しい場所へ転送するためだけに残している（ページの中身は使われない）。
// 転送をやめるときは Vercel のプロジェクトごと削除する。
const NEW = 'https://tkrsys-contents.vercel.app/laws';

const nextConfig = {
  reactStrictMode: true,
  redirects: async () => [
    { source: '/', destination: NEW, permanent: true },
    { source: '/:path*', destination: `${NEW}/:path*`, permanent: true },
  ],
};

export default nextConfig;
