import { Link } from 'react-router-dom';
import { Linkedin, Mail } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { navLinks, siteConfig } from '@/lib/site-config';
import { services } from '@/lib/content';

const footerServices = services.slice(0, 4);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-elevated text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <Logo size="sm" />
              <span className="text-sm font-bold uppercase tracking-widest">
                Dark Eagle
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-gray-400 transition-colors hover:text-brand-400"
                aria-label="E-mail"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/company/darkeagle"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors hover:text-brand-400"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Empresa
            </h2>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <span className="text-brand-500">/</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Serviços">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Serviços
            </h2>
            <ul className="mt-4 space-y-3">
              {footerServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/#servicos"
                    className="text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <span className="text-brand-500">/</span>{' '}
                    {service.title.split(' ')[0].toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-gray-300">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-gray-400">
                {siteConfig.address.city}, {siteConfig.address.region}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-gray-500 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <span className="hover:text-gray-300">Privacidade</span>
            <span className="hover:text-gray-300">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
