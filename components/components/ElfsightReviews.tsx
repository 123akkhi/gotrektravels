'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

export default function ElfsightReviews() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '200px' } // Pre-trigger 200px before user scrolls into view
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-[400px] flex items-center justify-center transition-opacity duration-500"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {/* Load Elfsight Platform Script as soon as component mounts */}
      <Script
        src="https://static.elfsight.com/platform/platform.js"
        strategy="lazyOnload"
      />

      {/* Render widget container directly into JSX */}
      <div
        className="elfsight-app-feec3dca-94f4-4ce2-b728-66a2038c27fc w-full"
        data-elfsight-app-lazy="false"
      />
    </div>
  );
}