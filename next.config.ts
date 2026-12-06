import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  output: 'export',
  // Apache/Nginx отдают index.html из директорий — ссылки вида /ru/ вместо /ru.html
  trailingSlash: true,
  // оптимизация изображений недоступна без сервера; ассеты и так локальные webp/png
  images: { unoptimized: true },
};

export default withNextIntl(nextConfig);
