import { Helmet } from "react-helmet-async";
import type { SeoConfig } from "@/lib/seo";

export default function SeoMeta({
  title,
  description,
  keywords,
  canonical,
  icons,
  openGraph,
  twitter,
  extraMeta,
  jsonLd,
}: SeoConfig) {
  return (
    <Helmet>
      <title>{title}</title>
      {description ? <meta name="description" content={description} /> : null}
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      {canonical ? <link rel="canonical" href={canonical} /> : null}

      {icons?.map((i) => (
        <link key={`${i.rel}-${i.url}`} rel={i.rel} href={i.url} />
      ))}

      <meta property="og:title" content={openGraph.title} />
      {openGraph.description ? (
        <meta property="og:description" content={openGraph.description} />
      ) : null}
      {openGraph.url ? <meta property="og:url" content={openGraph.url} /> : null}
      {openGraph.siteName ? (
        <meta property="og:site_name" content={openGraph.siteName} />
      ) : null}
      {openGraph.type ? <meta property="og:type" content={openGraph.type} /> : null}
      {openGraph.image?.url ? (
        <meta property="og:image" content={openGraph.image.url} />
      ) : null}
      {openGraph.image?.width ? (
        <meta property="og:image:width" content={String(openGraph.image.width)} />
      ) : null}
      {openGraph.image?.height ? (
        <meta property="og:image:height" content={String(openGraph.image.height)} />
      ) : null}
      {openGraph.image?.alt ? (
        <meta property="og:image:alt" content={openGraph.image.alt} />
      ) : null}

      <meta name="twitter:card" content={twitter.card} />
      <meta name="twitter:title" content={twitter.title} />
      {twitter.description ? (
        <meta name="twitter:description" content={twitter.description} />
      ) : null}
      {twitter.image ? <meta name="twitter:image" content={twitter.image} /> : null}

      {extraMeta?.map((m, idx) =>
        m.name ? (
          <meta key={`${m.name}-${idx}`} name={m.name} content={m.content} />
        ) : m.property ? (
          <meta key={`${m.property}-${idx}`} property={m.property} content={m.content} />
        ) : null
      )}

      {jsonLd ? (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      ) : null}
    </Helmet>
  );
}
