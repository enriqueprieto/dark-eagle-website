import { SeoHead } from '@/components/shared/SeoHead';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/animations/FadeIn';
import { TeamSection } from '@/sections/TeamSection';
import { content } from '@/lib/content';

export function AboutPage() {
  const { about, purpose } = content;

  return (
    <>
      <SeoHead
        title="Sobre"
        description="Conheça a Dark Eagle Cyber e nossa missão de transformar segurança em vantagem competitiva para organizações."
        path="/about"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />

          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            {about.paragraphs.map((paragraph, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <p className="text-lg leading-relaxed text-gray-400">{paragraph}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-gray-800/60 bg-surface-elevated py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={purpose.eyebrow} title={purpose.title} />

          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            {purpose.paragraphs.map((paragraph, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <p className="text-lg leading-relaxed text-gray-400">{paragraph}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <TeamSection />
    </>
  );
}
