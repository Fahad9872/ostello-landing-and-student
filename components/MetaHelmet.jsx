import Head from "next/head";
import Schema from "./Schema";

const DEFAULT_TITLE =
  "Ostello | Fastest Growing Learning Platform for School & Competitive Exam Prep";
const DEFAULT_DESCRIPTION =
  "Learn from expert educators, set your goals, and discover the best online courses for school and competitive exam preparation – all at affordable prices.";
const DEFAULT_KEYWORDS =
  "Coaching Institutes in Jangpura, best Coaching institutes in Jangpura, Coaching classes in Jangpura, Coaching in jangpura";
const DEFAULT_IMAGE =
  "https://www.ostello.co.in/assets/images/ostello-titled-logo.svg";
const DEFAULT_SLUG_URL = "https://www.ostello.co.in/";

const MetaHelmet = ({
  title,
  description,
  link,
  ogTwitterImage,
  ogType,
  keywords,
  custom,
  customNoScript,
  locations,
  review,
  images,
  rating,
  phonenumber,
  name,
  faqs,
  h1,
  h2,
  h3,
  is404,
  deepLinkId,
  mainNavigation,
  extraSchemas,
  // ⭐️ NEW PROPS for Article Schema ⭐️
  isArticle = false, // Defaults to false
  authorName,
  publishDate, // e.g., "2023-11-28"
  // ⭐️ END NEW PROPS ⭐️
}) => {
  // Check if it's a deep link (could be a query string with ID)
  const isDeepLink =
    deepLinkId ||
    (typeof window !== "undefined" && window.location.search.includes("id="));

  // Default image (use different logic if you want to handle deep links differently)
  const imageUrl = isDeepLink
    ? DEFAULT_IMAGE
    : images || ogTwitterImage || DEFAULT_IMAGE;

  const metaDescription = is404
    ? "The page you are looking for is not found. Download our app for more."
    : description || DEFAULT_DESCRIPTION;

  // Use current date for modified date if not explicitly set
  const modifiedDate = new Date().toISOString().split("T")[0];

  // --- WebSite Schema (Sitelinks Search Box) ---
  const webSiteSchema = {
    "@context": "http://schema.org",
    "@type": "WebSite",
    name: "Ostello", // 👈 This tells Google your preferred Site Name
    url: link || DEFAULT_SLUG_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${link || DEFAULT_SLUG_URL}search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  // --- ItemList Schema (Navigation) ---
  const itemListSchema = {
    "@context": "http://schema.org",
    "@type": "ItemList",
    itemListElement: mainNavigation?.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
      description: item.description,
    })),
  };

  // --- ⭐️ NEW: BlogPosting/Article Schema (Conditional) ⭐️
  const articleSchema = isArticle && {
    "@context": "https://schema.org",
    "@type": "BlogPosting", // Use BlogPosting for better specificity
    headline: title || DEFAULT_TITLE,
    description: metaDescription,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
    },
    datePublished: publishDate || modifiedDate,
    dateModified: modifiedDate,
    author: {
      "@type": "Person",
      name: authorName || "Ostello Team", // Fallback author name
    },
    publisher: {
      "@type": "Organization",
      name: "Ostello",
      logo: {
        "@type": "ImageObject",
        url: DEFAULT_IMAGE,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": link || DEFAULT_SLUG_URL,
    },
  };
  // --- ⭐️ END NEW: Article Schema ⭐️

  // Combine conditional and extra schemas for rendering
  const allExtraSchemas = [
    ...(articleSchema ? [articleSchema] : []),
    ...(Array.isArray(extraSchemas) ? extraSchemas : []),
  ];

  return (
    <>
      <Head>
        {/* Basic Metadata */}
        <title>{title || DEFAULT_TITLE}</title>
        <meta httpEquiv="x-ua-compatible" content="ie=edge; chrome=1" />
        <meta name="full-screen" content="yes" />
        <meta name="theme-color" content="#F5F5F5" />
        <meta name="google" content="notranslate" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, user-scalable=0, minimum-scale=1.0"
        />
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={keywords || DEFAULT_KEYWORDS} />

        {/* Twitter Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title || DEFAULT_TITLE} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={imageUrl} />

        {/* Canonical Link */}
        <link rel="canonical" href={link || DEFAULT_SLUG_URL} />

        {/* Open Graph Metadata */}
        <meta property="og:locale" content="en_US" />
        {/* Use ogType prop, defaulting to 'website', or 'article' if isArticle is true */}
        <meta
          property="og:type"
          content={ogType || (isArticle ? "article" : "website")}
        />
        <meta property="og:title" content={title || DEFAULT_TITLE} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:alt" content={metaDescription} />
        <meta property="og:url" content={link || DEFAULT_SLUG_URL} />

        {/* App Deep Link Metadata */}
        <meta property="al:android:url" content="ostello://your-deep-link" />
        <meta property="al:android:package" content="com.yourapp.package" />
        <meta property="al:android:app_name" content="Ostello" />
        <meta property="al:ios:url" content="ostello://your-deep-link" />
        <meta property="al:ios:app_store_id" content="6451157739" />
        <meta property="al:ios:app_name" content="Ostello" />

        {/* Schema Integration: LocalBusiness (Conditional) */}
        {name && phonenumber && locations && rating && review && (
          <Schema
            json={{
              "@context": "http://schema.org",
              "@type": "LocalBusiness",
              url: link || DEFAULT_SLUG_URL,
              name,
              address: `${locations[0]?.area}, ${locations[0]?.state}`,
              image: imageUrl,
              telephone: phonenumber || "",
              description: metaDescription,
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: rating || "5",
                bestRating: "5",
                ratingCount: review?.length || 1,
                worstRating: "1",
              },
              review,
              faqs,
              sameAs: [
                "https://www.facebook.com/ostellocare",
                "https://twitter.com/OstelloIndia",
                "https://www.linkedin.com/company/ostello-india/",
                "https://youtube.com/channel/UCO0FJ52dFGo4xS6f6NQ-qoQ",
              ],
            }}
          />
        )}

        {/* Inject Custom Scripts */}
        {custom && (
          <script
            dangerouslySetInnerHTML={{
              __html: custom,
            }}
          />
        )}

        {/* Inject Custom NoScript */}
        {customNoScript && (
          <noscript
            dangerouslySetInnerHTML={{
              __html: customNoScript,
            }}
          />
        )}
      </Head>

      {/* Structured Data for SEO: Standard Schemas */}
      <Schema json={webSiteSchema} />

      {mainNavigation?.length > 0 && <Schema json={itemListSchema} />}

      {/* ⭐️ Render BlogPosting and Extra Schemas ⭐️ */}
      {allExtraSchemas.map((schema, index) => (
        <Schema
          key={`extra-schema-${schema["@type"] || index}`}
          json={schema}
        />
      ))}
      {/* ⭐️ END Render Schemas ⭐️ */}

      {/* Structured Data for SEO: WebPage */}
      <Schema
        json={{
          "@context": "http://schema.org",
          "@type": "WebPage",
          name: title || DEFAULT_TITLE,
          description: metaDescription,
          headline: h1 || title || DEFAULT_TITLE, // Use title as fallback headline
          alternativeHeadline: h2 || "Default Subheadline",
          keywords: keywords || DEFAULT_KEYWORDS,
          image: imageUrl,
          mainEntityOfPage: link || DEFAULT_SLUG_URL,
        }}
      />
    </>
  );
};

export default MetaHelmet;
