import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { NeonShape } from '@/components/ui/NeonShape';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';

export function HighlightsSection() {
  const { highlights } = content;

  return (
    <section className="section-elevated py-16 sm:py-20">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {highlights.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.1}>
              <article className="card-dark relative overflow-hidden p-8 sm:p-10">
                <NeonShape
                  variant={index === 0 ? 'l-shape' : 'orb'}
                  className={index === 0 ? 'bottom-4 right-4' : 'right-0 top-0'}
                />
                {index === 1 && <NeonShape variant="grid" className="opacity-20" />}
                <div className="relative z-10">
                  <EyebrowLabel>{item.eyebrow}</EyebrowLabel>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <Link
                    to={item.href}
                    className="mt-6 inline-flex items-center text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
                  >
                    {item.cta}
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
