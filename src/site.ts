import { locales, defaultLocale, type Locale } from "@/i18n/config";

// Canonical origin. The site is served at the root of the custom domain
// pamoio.com (see next.config.ts / src/base-path.ts). orekio.fr 301-redirects
// here, path kept, so every SEO signal (canonical, hreflang, sitemap, OG url,
// structured data) must point unambiguously here to consolidate authority.
// orekio.app should 301-redirect to this origin at the DNS/host level.
export const SITE_URL = "https://pamoio.com";

export const SITE_NAME = "Orekio";

// The publishing company, as registered (Kbis). Feeds the Organization
// JSON-LD so search engines tie the brand to the legal entity.
export const COMPANY = {
  legalName: "OREKIO",
  siren: "130344369",
  address: {
    streetAddress: "101 rue Gabriel Péri, bâtiment C",
    postalCode: "94270",
    addressLocality: "Le Kremlin-Bicêtre",
    addressCountry: "FR",
  },
} as const;

// Official profiles of the brand elsewhere (LinkedIn, Instagram, app
// stores…). Emitted as the Organization's `sameAs`, which is how Google
// links them to the Orekio knowledge panel. Add each URL as it goes live.
export const APP_URL = "https://orekio.app";

// Every sign-up call to action on the site leads to the app's sign-up funnel.
// The funnel's first step reads the chosen offer from `?offre=<key>`, which
// only the plan cards send. The app sends a signed-in practitioner to their
// space, and the funnel's header links to the login page.
export const SIGNUP_URL = `${APP_URL}/inscription/offre`;

export const SOCIAL_PROFILES: readonly string[] = [APP_URL];

// Search-engine ownership-verification tokens. Paste the value from the
// "HTML tag" verification method (just the content="..." part, not the
// whole <meta> tag). Leave empty to emit nothing.
//   Google Search Console → Add property → URL prefix → HTML tag
//   Bing Webmaster Tools  → Add site → HTML Meta Tag  (or "Import from GSC")
export const GOOGLE_SITE_VERIFICATION =
  "v-qgFpauI-_r4erTvlJMF3a9cAs9zz7UaLZhvjwOdF4";
export const BING_SITE_VERIFICATION = "";

// hreflang codes emitted for each locale. Kept as bare language codes
// (Google matches "fr" to all French-speaking regions); x-default points
// at the French version, which is also where "/" redirects.
export const hreflangByLocale: Record<Locale, string> = {
  fr: "fr",
  en: "en",
};

// Open Graph locale codes.
export const ogLocaleByLocale: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_US",
};

// Prix definitifs. A faux, la page Tarifs floute les montants et ils sortent
// des metadonnees.
export const PRICES_FINAL = true;

// Every route below the locale segment, as the path suffix that follows
// "/<lang>" in each locale. "" is the locale home page. Pages whose slug
// differs per locale are served by app/[lang]/[page] (see src/views); the
// sitemap, nav and language switcher are all generated from this table.
export const routes = {
  home: { fr: "", en: "" },
  features: { fr: "/fonctionnalites", en: "/features" },
  assistant: { fr: "/assistant", en: "/assistant" },
  pricing: { fr: "/tarifs", en: "/pricing" },
  about: { fr: "/a-propos", en: "/about" },
  blog: { fr: "/blog", en: "/blog" },
  faq: { fr: "/faq", en: "/faq" },
  contact: { fr: "/contact", en: "/contact" },
  security: { fr: "/donnees-et-securite", en: "/data-and-security" },
  legalNotice: { fr: "/mentions-legales", en: "/legal-notice" },
  privacy: { fr: "/confidentialite", en: "/privacy" },
  terms: { fr: "/cgu", en: "/terms" },
  accountDeletion: { fr: "/account-deletion", en: "/account-deletion" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** Locale-prefixed path to a route, e.g. ("en", "pricing") → "/en/pricing". */
export function pathTo(lang: Locale, key: RouteKey): string {
  return `/${lang}${routes[key][lang]}`;
}

/** La demande de démonstration, au bas de l'accueil. */
export function demoHref(lang: Locale): string {
  return `${pathTo(lang, "home")}#demo`;
}

// Pages served but kept out of the sitemap and marked noindex (none today).
export const noindexRoutes: readonly RouteKey[] = [];

export const indexableRoutes = (Object.keys(routes) as RouteKey[]).filter(
  (k) => !noindexRoutes.includes(k),
);

// English pages used to live at their French slugs (/en/tarifs…). Each old
// address is still generated as a redirect stub (app/[lang]/[page]).
export const legacyRedirects: Readonly<
  Partial<Record<Locale, Record<string, RouteKey>>>
> = {
  en: {
    fonctionnalites: "features",
    tarifs: "pricing",
    "a-propos": "about",
    "mentions-legales": "legalNotice",
    confidentialite: "privacy",
    cgu: "terms",
  },
};

/** A path suffix shared by every locale, or one per locale. */
export type LocalizedSuffix = string | Readonly<Record<Locale, string>>;

export function suffixFor(suffix: LocalizedSuffix, lang: Locale): string {
  return typeof suffix === "string" ? suffix : suffix[lang];
}

/** Absolute URL for a locale + route suffix, e.g. ("en", "/tarifs"). */
export function absoluteUrl(lang: Locale, suffix: string = ""): string {
  return `${SITE_URL}/${lang}${suffix}`;
}

/**
 * `alternates` block for a page: a self-canonical plus one hreflang entry
 * per locale and an x-default. Relative paths compose with `metadataBase`
 * (set in the root layout).
 */
export function alternatesFor(
  lang: Locale,
  suffix: LocalizedSuffix = "",
) {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[hreflangByLocale[locale]] = `/${locale}${suffixFor(suffix, locale)}`;
  }
  languages["x-default"] = `/${defaultLocale}${suffixFor(suffix, defaultLocale)}`;
  return {
    canonical: `/${lang}${suffixFor(suffix, lang)}`,
    languages,
  };
}
