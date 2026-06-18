import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { NeonShape } from '@/components/ui/NeonShape';
import { FadeIn } from '@/components/animations/FadeIn';
import { useServices } from '@/hooks/useServices';
import { content } from '@/lib/content';

export function ServicesSection() {
  const { data: services, isLoading, isError } = useServices();
  const { value } = content;

  return (
    <section className="section-dark py-20 sm:py-28" id="servicos">
      <Container>
        <SectionHeading
          eyebrow={value.eyebrow}
          title={value.title}
          description={value.description}
          align="left"
          className="max-w-2xl"
        />

        {isLoading && (
          <div
            className="mt-16 grid gap-6 md:grid-cols-2"
            aria-busy="true"
            aria-label="Carregando serviços"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-xl bg-surface-elevated"
                aria-hidden="true"
              />
            ))}
          </div>
        )}

        {isError && (
          <p className="mt-16 text-center text-red-400" role="alert">
            Não foi possível carregar os serviços. Tente novamente mais tarde.
          </p>
        )}

        {services && (
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <FadeIn key={service.id} delay={index * 0.1}>
                <article className="card-dark relative overflow-hidden p-8">
                  <NeonShape
                    variant={index % 2 === 0 ? 'l-shape' : 'orb'}
                    className={
                      index % 2 === 0
                        ? 'bottom-2 right-2 opacity-60'
                        : 'right-4 top-4 opacity-40'
                    }
                  />
                  <div className="relative z-10">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">
                      <span className="text-brand-500">/</span>{' '}
                      {service.title.split(' ')[0]}
                    </p>
                    <h3 className="mt-3 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                      {service.description}
                    </p>
                    {service.items && (
                      <ul className="mt-6 space-y-2 border-t border-white/10 pt-6">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-gray-300"
                          >
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 bg-brand-500"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
