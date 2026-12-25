import { Helmet } from "react-helmet-async";
import { pageUrl, siteOrigin } from "@/lib/siteUrls";

interface SEOProps {
  title?: string;
  titleIsComplete?: boolean;
  description?: string;
  keywords?: string;
  canonical?: string | null;
  ogImage?: string;
  ogImageDimensions?: { width: number; height: number };
  ogType?: "website" | "article" | "product";
  ogLocale?: string;
  twitterCard?: "summary" | "summary_large_image";
  noIndex?: boolean;
  structuredData?: object;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

const DEFAULT_TITLE = "Axioware | Chiropractic AI Receptionist";
const DEFAULT_DESCRIPTION = "Remi answers new-patient calls, handles common questions, and helps chiropractic clinics book visits when the front desk is busy or closed.";
const SITE_NAME = "Axioware";
const DEFAULT_OG_IMAGE = "https://axioware.tech/og-image.webp";

export default function SEO({
  title,
  titleIsComplete = false,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageDimensions,
  ogType = "website",
  ogLocale = "en_GB",
  twitterCard = "summary_large_image",
  noIndex = false,
  structuredData,
  article,
}: SEOProps) {
  const fullTitle = title
    ? titleIsComplete || title.endsWith(` | ${SITE_NAME}`) ? title : `${title} | ${SITE_NAME}`
    : DEFAULT_TITLE;
  const canonicalUrl = canonical === null ? undefined : pageUrl(canonical ?? "/");

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content="Axioware" />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow"} />
      <meta name="googlebot" content={noIndex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"} />
      <meta name="bingbot" content={noIndex ? "noindex, nofollow" : "index, follow"} />
      
      {/* Canonical */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content={String(ogImageDimensions?.width ?? 1200)} />
      <meta property="og:image:height" content={String(ogImageDimensions?.height ?? 630)} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={ogLocale} />
      
      {/* Article specific OG tags */}
      {article && (
        <>
          {article.publishedTime && <meta property="article:published_time" content={article.publishedTime} />}
          {article.modifiedTime && <meta property="article:modified_time" content={article.modifiedTime} />}
          {article.author && <meta property="article:author" content={article.author} />}
          {article.section && <meta property="article:section" content={article.section} />}
          {article.tags?.map((tag) => <meta key={tag} property="article:tag" content={tag} />)}
        </>
      )}
      
      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      {canonicalUrl && <meta name="twitter:url" content={canonicalUrl} />}
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@axioware" />
      <meta name="twitter:creator" content="@axioware" />
      
      {/* Additional SEO */}
      <meta name="theme-color" content="#0f172a" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="format-detection" content="telephone=no" />
      
      {/* Route-specific structured data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}

// Pre-built structured data generators
export const generateServiceSchema = (service: {
  name: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: service.name,
  provider: {
    "@id": `${siteOrigin}/#organization`,
  },
  name: service.name,
  description: service.description,
  url: service.url.startsWith(siteOrigin) ? pageUrl(service.url.slice(siteOrigin.length)) : service.url,
});

export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: pageUrl(item.url),
  })),
});

export const generateArticleSchema = (article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedTime: string;
  modifiedTime?: string;
  author?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.description,
  image: article.image || DEFAULT_OG_IMAGE,
  url: pageUrl(article.url),
  datePublished: article.publishedTime,
  dateModified: article.modifiedTime || article.publishedTime,
  author: {
    "@type": "Organization",
    name: article.author || "Axioware",
  },
  publisher: {
    "@type": "Organization",
    name: "Axioware",
    logo: {
      "@type": "ImageObject",
      url: `${siteOrigin}/favicon.webp`,
    },
  },
});
