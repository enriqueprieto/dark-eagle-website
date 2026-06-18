import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '@/lib/site-config';
import { cn } from '@/utils/cn';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Logo } from '@/components/shared/Logo';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Dark Eagle Cyber — início"
        >
          <Logo size="sm" />
          <span className="hidden text-sm font-bold uppercase tracking-widest text-white sm:inline">
            Dark Eagle
          </span>
        </Link>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'flex items-center gap-2 text-sm font-medium transition-colors hover:text-white',
                location.pathname === link.href ? 'text-white' : 'text-gray-400',
              )}
            >
              <span className="h-1.5 w-1.5 bg-brand-500" aria-hidden="true" />
              {link.label}
            </Link>
          ))}
          <ButtonLink to="/contact" variant="gradient" size="sm">
            Fale conosco →
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-gray-400 hover:bg-white/10 hover:text-white lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-white/10 px-4 py-4 lg:hidden"
          aria-label="Navegação mobile"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className={cn(
                    'flex items-center gap-2 text-sm font-medium',
                    location.pathname === link.href ? 'text-white' : 'text-gray-400',
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="h-1.5 w-1.5 bg-brand-500" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <ButtonLink
                to="/contact"
                variant="gradient"
                className="w-full"
                onClick={() => setIsOpen(false)}
              >
                Fale conosco →
              </ButtonLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
