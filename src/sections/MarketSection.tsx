import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { NeonShape } from '@/components/ui/NeonShape';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';

export function MarketSection() {
  const { market } = content;

  return (
    <section className="section-light py-20 sm:py-28" id="mercado">
      <Container>
        <SectionHeading
          eyebrow={market.eyebrow}
          title={market.title}
          description={market.description}
          theme="light"
        />

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {market.stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <article className="card-dark relative overflow-hidden p-6">
                <NeonShape variant="grid" className="opacity-20" />
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-gray-400">{stat.detail}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn>
          <div className="mt-16 rounded-xl border border-gray-200 bg-white p-8 sm:p-10">
            <h3 className="text-xl font-bold text-gray-900">
              {market.opportunity.title}
            </h3>
            <p className="mt-4 text-gray-600">{market.opportunity.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {market.opportunity.drivers.map((driver) => (
                <li key={driver} className="flex items-start gap-2 text-sm text-gray-700">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand-500"
                    aria-hidden="true"
                  />
                  {driver}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
