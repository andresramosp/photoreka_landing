import AutoImport from "unplugin-auto-import/vite";
import { NaiveUiResolver } from "unplugin-vue-components/resolvers";
import Components from "unplugin-vue-components/vite";
import { UI_ZOOM_SCRIPT, uiZoomUnits } from "./ui-zoom/vite-plugin";
import {
  CONTEST_CATEGORIES,
  contestsInCategory,
} from "./app/utils/contestCategories";

const mainApiBaseUrl =
  import.meta.env.VITE_MAIN_API_BASE_URL || "http://localhost:3333";

// The contest pages are built from the API. Without it the build stops here,
// so the host keeps serving the previous deploy instead of empty pages.
// Returns the last segment of every page under /photo-contests/: one per
// contest, plus the categories (free, each genre) that have contests.
async function fetchContestSlugs(): Promise<string[]> {
  const url = `${mainApiBaseUrl}/api/contests`;
  type Listed = {
    slug: string;
    genre: string;
    facts?: { isFree?: boolean | null } | null;
  };
  let contests: Listed[] = [];
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = (await response.json()) as { contests?: Listed[] };
    contests = body.contests ?? [];
  } catch (error) {
    throw new Error(
      `[photo-contests] Could not read ${url}: ${(error as Error).message}. Build aborted.`,
    );
  }
  if (!contests.length) {
    throw new Error(`[photo-contests] ${url} returned no contests. Build aborted.`);
  }
  return [
    ...CONTEST_CATEGORIES.filter(
      (category) => contestsInCategory(contests, category).length,
    ).map((category) => category.slug),
    ...contests.map((contest) => contest.slug),
  ];
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  modules: ["nuxtjs-naive-ui", "@nuxtjs/color-mode"],
  css: ["~/assets/global.scss", "~/assets/landing-system.scss"],

  // SSR needed at build time for proper static prerendering; no server runs at deploy time
  ssr: true,

  runtimeConfig: {
    public: {
      mainApiBaseUrl,
      gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || "G-WK7N5SVNVD",
      appUrl: import.meta.env.VITE_APP_URL || "https://app.photoreka.com",
      siteUrl: import.meta.env.VITE_SITE_URL || "https://www.photoreka.com",
      // Env.schema.enum.optional(['open', 'waiting_list'] as const)
      registrationMode: (process.env.NUXT_PUBLIC_REGISTRATION_MODE ||
        "open") as "open" | "waiting_list",
    },
  },

  colorMode: {
    preference: "dark",
    fallback: "dark",
    dataValue: "theme",
    storageKey: "photoreka-theme-mode",
    classSuffix: "",
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
        prefix: "og: https://ogp.me/ns#",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "color-scheme", content: "dark light" },
        {
          name: "format-detection",
          content: "telephone=no, date=no, email=no, address=no",
        },
        // Meta tags base - se sobrescriben por página
        {
          name: "mobile-web-app-capable",
          content: "yes",
        },
        {
          name: "apple-mobile-web-app-status-bar-style",
          content: "black-translucent",
        },
      ],
      link: [
        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "preload",
          href: "https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;500;600;700;800;900&display=swap",
          as: "style",
        },
        // Favicon
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon.png",
        },
      ],
      script: [
        // Scale the UI the way browser zoom would: up on large screens, to 90% on laptops (see ui-zoom/).
        { innerHTML: UI_ZOOM_SCRIPT, tagPosition: "head", tagPriority: "critical" },
        // Enables the hidden-until-revealed states of the lx landing system
        // before first paint; skipped for reduced motion, and without JS the
        // content simply renders visible.
        {
          innerHTML:
            "(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('lx-motion')}}catch(e){}})();",
          tagPosition: "head",
        },
      ],
    },
  },


  build: {
    transpile: [
      ({ isClient }: { isClient: boolean }) => (isClient ? false : "vueuc"),
      ({ isClient }: { isClient: boolean }) => (isClient ? false : "naive-ui"),
      ({ isClient }: { isClient: boolean }) =>
        isClient ? false : "@css-render/vue3-ssr",
      ({ isClient }: { isClient: boolean }) =>
        isClient ? false : "@juggle/resize-observer",
    ],
  },

  experimental: {
    payloadExtraction: false,
    // The static host 308-redirects /page to /page/; linking straight to the
    // final URL saves crawlers and visitors that hop.
    defaults: {
      nuxtLink: { trailingSlash: "append" },
    },
  },

  // Configuración de generación para SEO
  routeRules: {
    "/": { prerender: true },
    "/terms": { prerender: true },
    "/privacy": { prerender: true },
    "/blog": { prerender: true },
    // "/blog/folders-are-a-failed-metaphor": { prerender: true },
    "/blog/chatlab-a-conversation-with-your-entire-archive": {
      prerender: true,
    },
    "/blog/catalog-3d-universe-not-a-grid": { prerender: true },
    "/blog/peakto-alternative-windows": { prerender: true },
    "/blog/digikam-vs-photoreka": { prerender: true },
    "/blog/photoprism-vs-photoreka": { prerender: true },
    "/blog/how-to-choose-photos-for-a-photo-contest": { prerender: true },
    "/blog/how-to-pick-your-best-photos": { prerender: true },
    "/blog/best-ai-photo-rater": { prerender: true },
    "/blog/best-ai-culling-software": { prerender: true },
    "/blog/aftershoot-pricing-alternatives": { prerender: true },
    "/blog/best-ai-photo-organizer": { prerender: true },
    "/blog/excire-search-vs-photoreka": { prerender: true },
    "/ai_photo_organizer": { prerender: true },
    "/ai_photo_search": { prerender: true },
    "/ai_photo_culling": { prerender: true },
    "/photo_scoring": { prerender: true },
    "/photo_chat": { prerender: true },
    "/ai_photo_storyboard": { prerender: true },
    "/photography_portfolio_builder": { prerender: true },
    "/ai_geo_inference": { prerender: true },
    "/ai_geo_recovery": { prerender: true },
    "/interactive_photo_gallery": { prerender: true },
    "/ai_photo_picks": { prerender: true },
    "/photography_portfolio_review": { prerender: true },
    "/lightroom_search_plugin": { prerender: true },
    "/commercial_photography": { prerender: true },
    "/ai_image_library_search": { prerender: true },
    "/framer": { prerender: true },
    "/photo-contests": { prerender: true },
  },

  hooks: {
    async "prerender:routes"(ctx) {
      for (const slug of await fetchContestSlugs()) {
        ctx.routes.add(`/photo-contests/${slug}`);
      }
    },
  },

  nitro: {
    preset: "static",
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: [
        "/",
        "/terms",
        "/privacy",
        // "/blog",
        // "/blog/folders-are-a-failed-metaphor",
        // "/blog/catalog-3d-universe-not-a-grid",
        // "/blog/peakto-alternative-windows",
        "/ai_photo_organizer",
        "/ai_photo_search",
        "/ai_photo_culling",
        "/photo_scoring",
        "/photo_chat",
        "/ai_photo_storyboard",
        "/photography_portfolio_builder",
        "/ai_geo_inference",
        "/ai_geo_recovery",
        "/interactive_photo_gallery",
        "/ai_photo_picks",
        "/photography_portfolio_review",
        "/lightroom_search_plugin",
        "/commercial_photography",
        "/ai_image_library_search",
        "/framer",
        "/photo-contests",
        "/sitemap-contests.xml",
        "/contests-data.json",
      ],
    },
  },

  vite: {
    plugins: [
      ...uiZoomUnits(),
      AutoImport({
        imports: [
          {
            "naive-ui": [
              "useDialog",
              "useMessage",
              "useNotification",
              "useLoadingBar",
            ],
          },
        ],
      }),
      Components({
        resolvers: [NaiveUiResolver()],
      }),
    ],
    optimizeDeps: {
      include: ["vueuc", "naive-ui", "@vicons/ionicons5"],
    },
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            "naive-ui": ["naive-ui"],
            icons: ["@vicons/ionicons5", "@vicons/carbon", "@vicons/fluent"],
          },
        },
      },
    },
  },
});
