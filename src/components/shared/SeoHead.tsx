import { Helmet } from 'react-helmet-async';
import {
  buildCanonicalUrl,
  buildOrganizationSchema,
  buildPageTitle,
  buildWebPageSchema,
  type SeoProps,
} from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export function SeoHead({
  title,
  description = siteConfig.description,
  path = '/',
  image = '/og-image.png',
  type = 'website',
  noIndex = false,
}: SeoProps) {
  const pageTitle = buildPageTitle(title);
  const canonicalUrl = buildCanonicalUrl(path);
  const imageUrl = image.startsWith('http') ? image : `${siteConfig.url}${image}`;
  const webPageSchema = buildWebPageSchema(pageTitle, description, path);
  const organizationSchema = buildOrganizationSchema();

  return (
    <Helmet>
      <html lang="pt-BR" />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content={siteConfig.locale} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteConfig.twitterHandle} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
    </Helmet>
  );
}
