/**
 * Site-wide constants.
 *
 * VITE_SITE_URL can be set as an environment variable at build time.
 * If unset, defaults to the Replit deployment URL.
 * Update this to your production domain once deployed.
 */
export const SITE_URL: string =
  import.meta.env.VITE_SITE_URL ?? "https://aims-guard.replit.app";

export const SITE_NAME = "AIMS Guard";

export const SITE_TAGLINE =
  "Operationalising Human Oversight through Accountability Triggers.";

export const SITE_DESCRIPTION =
  "AIMS Guard operationalises Human Oversight through Accountability Triggers — structured governance checkpoints that convert AI governance policies into auditable execution. An independent initiative by Luxyn Ethics & Governance.";

// ---------------------------------------------------------------------------
// Social / contact links
// ---------------------------------------------------------------------------

export const LINKS = {
  linkedin:
    "https://www.linkedin.com/in/japmandeep-ahluwalia-a834ab24/",
  githubProfile:
    "https://github.com/frozenheart7771-ship-it",
  githubAte:
    "https://github.com/frozenheart7771-ship-it/aims-guard-accountability-trigger-engine",
  practitionerForm:
    "https://docs.google.com/forms/d/1qz_xbPN6q-hwge4Ukx_74Z23u9BiSkTgUczMERG6NV8/viewform",
  email: "mailto:ahluwaliasunny@yahoo.co.uk",
} as const;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/frameworks", label: "Frameworks" },
  { href: "/reviews", label: "Practitioner Reviews & Discussions" },
  { href: "/publications", label: "Publications" },
  { href: "/about", label: "About" },
  { href: "/get-involved", label: "Get Involved" },
] as const;

export type NavLink = (typeof NAV_LINKS)[number];
