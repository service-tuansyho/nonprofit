"use client";

import config from "@/config/config.json";
import { plainify } from "@/lib/utils/textConverter";
import { usePathname } from "next/navigation";

const SeoMeta = ({
  title,
  meta_title,
  image,
  description,
  canonical,
  noindex,
  type = "website",
  publishedTime,
}: {
  title?: string;
  meta_title?: string;
  image?: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
}) => {
  const { meta_image, meta_author, meta_description } = config.metadata;
  const { base_url } = config.site;
  const pathname = usePathname();
  const pageTitle = plainify(
    meta_title ? meta_title : title ? title : config.site.title,
  );
  const pageDescription = plainify(
    description ? description : meta_description,
  );
  const siteBaseUrl = `${base_url.replace(/\/+$/, "")}/`;
  const canonicalUrl = noindex
    ? undefined
    : new URL(canonical || pathname, siteBaseUrl).toString();
  const imageUrl = new URL(image || meta_image, siteBaseUrl).toString();

  return (
    <>
      {/* title */}
      <title>{pageTitle}</title>

      {/* canonical url */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* robots */}
      <meta
        name="robots"
        content={
          noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large"
        }
      />

      {/* meta-description */}
      <meta name="description" content={pageDescription} />

      {/* author from config.json */}
      <meta name="author" content={meta_author} />

      {/* og-title */}
      <meta property="og:title" content={pageTitle} />

      {/* og-description */}
      <meta property="og:description" content={pageDescription} />
      <meta property="og:site_name" content={config.site.title} />
      <meta property="og:type" content={type} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}

      {/* twitter-title */}
      <meta name="twitter:title" content={pageTitle} />

      {/* twitter-description */}
      <meta name="twitter:description" content={pageDescription} />

      {/* og-image */}
      <meta property="og:image" content={imageUrl} />

      {/* twitter-image */}
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
};

export default SeoMeta;
