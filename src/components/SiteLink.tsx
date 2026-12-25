import { forwardRef } from "react";
import { Link as RouterLink, parsePath, type LinkProps } from "react-router-dom";
import { canonicalPagePath } from "@/lib/siteUrls";

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function SiteLink({ to, ...props }, ref) {
  const target = typeof to === "string" ? parsePath(to) : to;
  const { pathname } = target;

  if (pathname?.startsWith("/") && !pathname.startsWith("//")) {
    return <RouterLink {...props} ref={ref} to={{ ...target, pathname: canonicalPagePath(pathname) }} />;
  }

  return <RouterLink {...props} ref={ref} to={to} />;
});
