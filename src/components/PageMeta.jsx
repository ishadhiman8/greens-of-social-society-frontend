import { useEffect } from 'react';
import { ORG_INFO } from '../data/organization';

export default function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | GREENS OF SOCIAL SOCIETY`
      : 'GREENS OF SOCIAL SOCIETY | Building a Healthy, Empowered & Prosperous Society';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    const canonicalUrl = `${ORG_INFO.website}${window.location.pathname === '/' ? '/' : window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description]);

  return null;
}
