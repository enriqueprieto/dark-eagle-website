import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';

export function AboutSection() {
  const { about } = content;

  return (
    <section
      className="border-t border-gray-800/60 bg-surface-elevated py-20 sm:py-28"
      id="sobre"
    >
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
  );
}
