import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';

export function AboutSection() {
  const { about } = content;

  return (
    <section className="section-light py-20 sm:py-28" id="sobre">
      <Container>
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          theme="light"
          align="left"
          className="max-w-2xl"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            {about.paragraphs.map((paragraph, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <p className="text-lg leading-relaxed text-gray-600">{paragraph}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-brand-500/20 via-brand-400/15 to-accent-cyan/10">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(76,110,250,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.15) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 rounded-full bg-gradient-brand opacity-50 blur-3xl" />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
