import { lazy, Suspense } from 'react';

const HeroSection = lazy(() =>
  import('@/sections/HeroSection').then((m) => ({ default: m.HeroSection })),
);
const HighlightsSection = lazy(() =>
  import('@/sections/HighlightsSection').then((m) => ({ default: m.HighlightsSection })),
);
const AboutSection = lazy(() =>
  import('@/sections/AboutSection').then((m) => ({ default: m.AboutSection })),
);
const ServicesSection = lazy(() =>
  import('@/sections/ServicesSection').then((m) => ({ default: m.ServicesSection })),
);
const MarketSection = lazy(() =>
  import('@/sections/MarketSection').then((m) => ({ default: m.MarketSection })),
);
const CtaSection = lazy(() =>
  import('@/sections/CtaSection').then((m) => ({ default: m.CtaSection })),
);

function SectionFallback() {
  return (
    <div
      className="min-h-[200px] animate-pulse bg-surface-elevated/50"
      aria-hidden="true"
    />
  );
}

export function HomePage() {
  return (
    <>
      <Suspense fallback={<SectionFallback />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <HighlightsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ServicesSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <MarketSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CtaSection />
      </Suspense>
    </>
  );
}
