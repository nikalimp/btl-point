import type { NextConfig } from "next";

// Статический экспорт: папка out/ выкладывается на хостинг REG.RU через deploy-kit.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: { globalNotFound: true },
};

export default nextConfig;
