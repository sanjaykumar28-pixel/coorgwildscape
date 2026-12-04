import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    const fullTitle = title.includes(BUSINESS_CONFIG.brandName)
      ? title
      : `${title} | ${BUSINESS_CONFIG.brandName}`;
    document.title = fullTitle;

    const currentUrl = window.location.origin + window.location.pathname;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    upsertMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }
  }, [title, description]);
}
