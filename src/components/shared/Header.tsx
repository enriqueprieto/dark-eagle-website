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
    <header className="sticky top-0 z-40 border-b border-gray-800/60 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
          aria-label="Dark Eagle Cyber — início"
        >
          <Logo size="sm" />
          <span>Dark Eagle Cyber</span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-white',
                location.pathname === link.href ? 'text-white' : 'text-gray-400',
              )}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink to="/contact" size="sm">
            Fale conosco
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-gray-400 hover:bg-surface-elevated hover:text-white md:hidden"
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
          className="border-t border-gray-800/60 px-4 py-4 md:hidden"
          aria-label="Navegação mobile"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className={cn(
                    'block text-sm font-medium',
                    location.pathname === link.href ? 'text-white' : 'text-gray-400',
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <ButtonLink
                to="/contact"
                className="w-full"
                onClick={() => setIsOpen(false)}
              >
                Fale conosco
              </ButtonLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
