import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

function setMetaTag(selector: string, content: string, attrName: 'name' | 'property', key: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({ title, description, canonicalPath = '/' }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    setMetaTag('meta[name="description"]', description, 'name', 'description');
    setMetaTag('meta[property="og:title"]', title, 'property', 'og:title');
    setMetaTag('meta[property="og:description"]', description, 'property', 'og:description');
    setMetaTag('meta[name="twitter:title"]', title, 'name', 'twitter:title');
    setMetaTag('meta[name="twitter:description"]', description, 'name', 'twitter:description');

    const baseUrl =
      import.meta.env.VITE_SITE_URL?.trim().replace(/\/$/, '') || window.location.origin;
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalHref = `${baseUrl}${normalizedPath}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
    setMetaTag('meta[property="og:url"]', canonicalHref, 'property', 'og:url');
  }, [title, description, canonicalPath]);

  return null;
}
