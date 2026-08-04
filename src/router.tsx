import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Prerendered pages are written as <path>/index.html, so GitHub Pages 301s
    // /blog/a -> /blog/a/. Emit the trailing slash in every <Link> so internal
    // links, canonicals and the sitemap all point at the same URL — otherwise
    // every crawl path costs Googlebot a redirect hop.
    trailingSlash: "always",
  });

  return router;
};
