export const siteOrigin = "https://axioware.tech";

export function canonicalPagePath(pathname: string) {
  return `${pathname.replace(/\/+$/, "")}/`;
}

export function pageUrl(pathname: string) {
  return `${siteOrigin}${canonicalPagePath(pathname)}`;
}
