import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';
import { ArrowRight } from 'lucide-react';

export function CtaSection() {
  const { cta } = content;

  return (
    <section className="border-t border-gray-800/60 py-20 sm:py-28">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-950 to-surface-elevated px-8 py-16 text-center sm:px-16">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-600/10 to-transparent"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">
                {cta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-gray-400">{cta.description}</p>
              <ButtonLink to="/contact" size="lg" className="mt-8">
                {cta.button}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
