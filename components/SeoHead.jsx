import Head from "next/head";

const SeoHead = ({ title, description, canonicalUrl, og = {}, twitter = {}, jsonLd }) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:title" content={og.title || title} />
      <meta property="og:description" content={og.description || description} />
      {og.image && <meta property="og:image" content={og.image} />}

      <meta name="twitter:card" content={twitter.cardType || "summary_large_image"} />
      <meta name="twitter:title" content={twitter.title || title} />
      <meta name="twitter:description" content={twitter.description || description} />
      {twitter.image && <meta name="twitter:image" content={twitter.image} />}

      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </Head>
  );
};

export default SeoHead;
