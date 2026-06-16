import { SeoHead } from '@/components/shared/SeoHead';
import { ContactForm } from '@/components/shared/ContactForm';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { content } from '@/lib/content';
import { siteConfig } from '@/lib/site-config';
import { Mail, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  const { contact } = content;

  return (
    <>
      <SeoHead
        title="Contato"
        description="Entre em contato com a Dark Eagle Cyber. Vamos conversar sobre como fortalecer a segurança da sua organização."
        path="/contact"
      />
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={contact.eyebrow}
            title={contact.title}
            description={contact.description}
          />

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium text-white">E-mail</h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 text-gray-400 hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium text-white">Telefone</h3>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="mt-1 text-gray-400 hover:text-white"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium text-white">Localização</h3>
                  <address className="mt-1 not-italic text-gray-400">
                    {siteConfig.address.city}, {siteConfig.address.region} —{' '}
                    {siteConfig.address.country}
                  </address>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
