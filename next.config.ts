import type { NextConfig } from 'next';
import withExportImages from 'next-export-optimize-images';
import createNextIntlPlugin from 'next-intl/plugin';

const isStaticExport = process.env.STATIC_EXPORT === 'true';

const withNextIntl = createNextIntlPlugin();

const baseConfig: NextConfig = {
  ...(isStaticExport ? { output: 'export' as const } : {}),
  images: {
    formats: ['image/webp'],
  },
};

export default async (): Promise<NextConfig> => {
  const config = withNextIntl(baseConfig);

  if (isStaticExport) {
    return withExportImages(config);
  }

  return config;
};
