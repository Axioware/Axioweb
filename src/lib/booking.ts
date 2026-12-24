import { useLocation } from "react-router-dom";

export const customAiEnquirySource = "custom-ai-solutions";

export function getBookCallHref(search = "") {
  return `/book-demo${search}`;
}

export function useBookCallHref() {
  const { search } = useLocation();
  return getBookCallHref(search);
}
