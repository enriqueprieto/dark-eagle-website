import { SeoHead } from '@/components/shared/SeoHead';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { FadeIn } from '@/components/animations/FadeIn';
import { CyberHeroEffect } from '@/components/animations/CyberHeroEffect';
import { content } from '@/lib/content';

export function HeroSection() {
  const { hero } = content;

  return (
    <>
      <SeoHead path="/" />
      <section className="relative min-h-[85vh] overflow-hidden">
        <CyberHeroEffect />
        <Container className="relative flex min-h-[85vh] items-center py-20">
          <FadeIn>
            <div className="max-w-3xl">
              <EyebrowLabel className="mb-6">{hero.eyebrow}</EyebrowLabel>
              <h1 className="text-balance text-4xl font-extrabold uppercase leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                {hero.title}
                <br />
                <span className="text-white">{hero.titleHighlight}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
                {hero.description}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ButtonLink to="/contact" variant="white" size="lg">
                  {hero.ctaPrimary} →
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
