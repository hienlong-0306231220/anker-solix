export type SeoIcon = { rel: string; url: string };
export type SeoImage = { url: string; width?: number; height?: number; alt?: string };

export type SeoMetaSource = {
  title?: string;
  description?: string;
  keywords?: string;
  icons?: SeoIcon[];
  alternates?: { canonical?: string };
  openGraph?: {
    title?: string;
    description?: string;
    url?: string;
    siteName?: string;
    images?: SeoImage[];
    type?: string;
  };
  twitter?: {
    card?: string;
    title?: string;
    description?: string;
    images?: string[];
  };
};

export type SeoConfig = {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  icons?: SeoIcon[];
  openGraph: {
    title: string;
    description: string;
    url?: string;
    siteName?: string;
    type: string;
    image?: SeoImage;
  };
  twitter: {
    card: string;
    title: string;
    description: string;
    image?: string;
  };
  extraMeta?: Array<{ name?: string; property?: string; content: string }>;
  jsonLd?: object | object[];
};

type BuildSeoOptions = {
  meta?: SeoMetaSource | null;
  defaults: {
    title: string;
    description?: string;
    keywords?: string;
    canonical?: string;
    image?: string;
  };
  ogType?: string;
  siteName?: string;
  extraMeta?: SeoConfig["extraMeta"];
};

export function buildSeo(options: BuildSeoOptions): SeoConfig {
  const { meta, defaults, ogType, siteName, extraMeta } = options;
  const title = meta?.title || defaults.title;
  const description = meta?.description || defaults.description || "";
  const keywords = meta?.keywords || defaults.keywords;
  const canonical = meta?.alternates?.canonical || defaults.canonical;

  const ogTitle = meta?.openGraph?.title || title;
  const ogDescription = meta?.openGraph?.description || description;
  const ogUrl = meta?.openGraph?.url || canonical;
  const ogSiteName = meta?.openGraph?.siteName || siteName;
  const ogTypeFinal = meta?.openGraph?.type || ogType || "website";
  const ogImageMeta = meta?.openGraph?.images?.[0];
  const ogImageUrl = ogImageMeta?.url || defaults.image;

  const twitterTitle = meta?.twitter?.title || ogTitle;
  const twitterDescription = meta?.twitter?.description || ogDescription;
  const twitterImage = meta?.twitter?.images?.[0] || ogImageUrl;
  const twitterCard = meta?.twitter?.card || "summary_large_image";

  return {
    title,
    description,
    keywords,
    canonical,
    icons: meta?.icons,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: ogUrl,
      siteName: ogSiteName,
      type: ogTypeFinal,
      image: ogImageUrl
        ? {
          url: ogImageUrl,
          width: ogImageMeta?.width,
          height: ogImageMeta?.height,
          alt: ogImageMeta?.alt,
        }
        : undefined,
    },
    twitter: {
      card: twitterCard,
      title: twitterTitle,
      description: twitterDescription,
      image: twitterImage,
    },
    extraMeta,
  };
}
