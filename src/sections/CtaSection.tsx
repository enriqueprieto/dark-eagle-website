import { ButtonLink } from '@/components/ui/ButtonLink';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';

export function CtaSection() {
  const { cta } = content;

  return (
    <section className="bg-gradient-cta py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl">
            <EyebrowLabel className="!text-white/80">{cta.eyebrow}</EyebrowLabel>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {cta.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">{cta.description}</p>
            <ButtonLink to="/contact" variant="white" size="lg" className="mt-8">
              {cta.button}
            </ButtonLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
