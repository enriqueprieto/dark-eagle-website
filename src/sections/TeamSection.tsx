import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';

export function TeamSection() {
  const { team } = content;

  return (
    <section className="border-t border-gray-800/60 py-20 sm:py-28" id="equipe">
      <Container>
        <SectionHeading eyebrow={team.eyebrow} title={team.title} />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {team.members.map((member, index) => (
            <FadeIn key={member.id} delay={index * 0.1}>
              <article className="h-full rounded-2xl border border-gray-800 bg-surface-elevated p-8">
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-600/20 text-lg font-bold text-brand-400"
                    aria-hidden="true"
                  >
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                    <p className="text-sm font-medium text-brand-400">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-400">{member.bio}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
