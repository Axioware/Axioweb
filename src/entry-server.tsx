import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppProviders } from "./App";
import AnimatedRoutes from "./components/AnimatedRoutes";
import { blogPosts } from "./data/blogArticles";
import { solutions } from "./data/navigation";
import { featuredCaseStudies } from "./data/caseStudies";
import { servicePages } from "./pages/services/ServicePageTemplate";
import { pageUrl } from "./lib/siteUrls";
import { serviceData } from "./pages/services/GenericService";

const publishedRoutes = [
  "/",
  "/about",
  "/contact",
  "/case-studies",
  "/faq",
  "/book-demo",
  "/how-it-works",
  "/follow-ups-and-reminders",
  solutions.chiropractors.href,
  solutions.dentists.href,
  solutions.spas.href,
  solutions.customAi.href,
  "/privacy",
  "/terms",
  "/services",
  "/services/voice-agents",
  "/services/chatbots",
  ...Object.keys(servicePages).map((slug) => `/services/${slug}`),
  ...featuredCaseStudies.map(({ slug }) => `/case-studies/${slug}`),
];

export function getPrerenderRoutes() {
  return [...new Set([
    ...publishedRoutes,
    "/portfolio",
    "/blog",
    "/dental-agent",
    ...solutions.dentists.aliases,
    ...solutions.customAi.aliases,
    "/careers",
    ...Object.keys(serviceData).map((slug) => `/services/${slug}`),
    ...blogPosts.flatMap((post) => [
      `/blog/${post.id}`,
      ...(post.legacyIds ?? []).map((legacyId) => `/blog/${legacyId}`),
    ]),
    ...featuredCaseStudies.flatMap(({ aliases = [] }) =>
      aliases.map((slug) => `/case-studies/${slug}`),
    ),
  ])];
}

export function getSitemapUrls() {
  return new Map(publishedRoutes.map((route) => [route, pageUrl(route)]));
}

export function renderRoute(url: string) {
  const helmetContext: { helmet?: unknown } = {};
  const html = renderToString(
    <AppProviders helmetContext={helmetContext} prerendered>
      <StaticRouter location={url}>
        <AnimatedRoutes />
      </StaticRouter>
    </AppProviders>,
  );

  return { html, helmet: helmetContext.helmet as any };
}
