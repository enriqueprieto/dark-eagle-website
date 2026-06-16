import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import { content } from '@/lib/content';
import { TrendingUp } from 'lucide-react';

export function MarketSection() {
  const { market } = content;

  return (
    <section
      className="border-t border-gray-800/60 bg-surface-elevated py-20 sm:py-28"
      id="mercado"
    >
      <Container>
        <SectionHeading
          eyebrow={market.eyebrow}
          title={market.title}
          description={market.description}
        />

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {market.stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <article className="h-full rounded-2xl border border-gray-800 bg-surface p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                  <TrendingUp className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-medium text-brand-300">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-gray-400">{stat.detail}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn>
          <div className="mt-16 rounded-2xl border border-gray-800 bg-surface p-8 sm:p-10">
            <h3 className="text-xl font-semibold text-white">
              {market.opportunity.title}
            </h3>
            <p className="mt-4 text-gray-400">{market.opportunity.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {market.opportunity.drivers.map((driver) => (
                <li key={driver} className="flex items-start gap-2 text-sm text-gray-300">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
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
