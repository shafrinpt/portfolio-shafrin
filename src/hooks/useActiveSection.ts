import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], enabled = true): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const updateFromScroll = () => {
      const scrollTop = window.scrollY + 140;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.offsetTop <= scrollTop) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, [sectionIds, enabled]);

  return activeId;
}
