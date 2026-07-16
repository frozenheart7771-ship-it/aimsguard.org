import { Helmet } from "react-helmet-async";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

const OG_IMAGE = `${SITE_URL}/opengraph.jpg`;

interface SEOProps {
  /** Short page title — the site name is appended automatically. */
  title: string;
  /** 150–160 character page description for search results. */
  description: string;
  /** Canonical path, e.g. "/frameworks". Use "/" for the home page. */
  path: string;
  /** Optional Schema.org JSON-LD object for structured data. */
  schema?: Record<string, unknown>;
}

/**
 * Drop-in SEO component for per-page <head> management.
 *
 * Usage:
 *   <SEO
 *     title="Frameworks"
 *     description="Explore AIMS Guard's AI governance frameworks."
 *     path="/frameworks"
 *   />
 *
 * Outputs: <title>, meta description, canonical link, Open Graph,
 * Twitter/X card tags, and optional Schema.org JSON-LD.
 */
export function SEO({ title, description, path, schema }: SEOProps) {
  const canonical = `${SITE_URL}${path}`;
  // Home page uses just the full brand title; inner pages append site name.
  const fullTitle =
    path === "/" ? title : `${title} | ${SITE_NAME}`;

  return (
    <Helmet>
      {/* ---- Core ---- */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* ---- Open Graph ---- */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE_NAME} — Operationalising AI Governance`} />
      <meta property="og:locale" content="en_GB" />

      {/* ---- Twitter / X card ---- */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content={`${SITE_NAME} — Operationalising AI Governance`} />

      {/* ---- Additional signals ---- */}
      <meta
        name="author"
        content="Japmandeep (Sunny) Ahluwalia — Luxyn Ethics &amp; Governance"
      />
      <meta
        name="robots"
        content="index, follow, max-snippet:-1, max-image-preview:large"
      />

      {/* ---- Schema.org structured data (JSON-LD) ---- */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema, null, 2)}
        </script>
      )}
    </Helmet>
  );
}
