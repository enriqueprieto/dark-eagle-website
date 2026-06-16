import { SeoHead } from '@/components/shared/SeoHead';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';
import { ArrowRight, Shield } from 'lucide-react';

export function HeroSection() {
  const { hero } = content;

  return (
    <>
      <SeoHead path="/" />
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-900/30 via-surface to-surface"
          aria-hidden="true"
        />
        <Container className="relative">
          <FadeIn>
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
                <Shield className="h-4 w-4" aria-hidden="true" />
                {hero.eyebrow}
              </div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                {hero.title}{' '}
                <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
                  {hero.titleHighlight}
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-gray-400 sm:text-xl">
                {hero.description}
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <ButtonLink to="/contact" size="lg">
                  {hero.ctaPrimary}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/about" variant="outline" size="lg">
                  {hero.ctaSecondary}
                </ButtonLink>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
