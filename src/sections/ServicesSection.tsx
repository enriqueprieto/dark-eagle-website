import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/animations/FadeIn';
import { useServices } from '@/hooks/useServices';
import { content } from '@/lib/content';
import { Check } from 'lucide-react';

export function ServicesSection() {
  const { data: services, isLoading, isError } = useServices();
  const { value } = content;

  return (
    <section className="py-20 sm:py-28" id="servicos">
      <Container>
        <SectionHeading
          eyebrow={value.eyebrow}
          title={value.title}
          description={value.description}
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
                className="h-56 animate-pulse rounded-2xl bg-surface-elevated"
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
                <article className="h-full rounded-2xl border border-gray-800 bg-surface-elevated p-8">
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-gray-400">{service.description}</p>
                  {service.items && (
                    <ul className="mt-6 space-y-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-gray-300"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
