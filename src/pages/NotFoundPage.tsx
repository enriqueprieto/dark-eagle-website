import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/shared/SeoHead';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { content } from '@/lib/content';

export function NotFoundPage() {
  const { notFound } = content;

  return (
    <>
      <SeoHead title="Página não encontrada" path="/404" noIndex />
      <section className="flex min-h-[60vh] items-center py-20">
        <Container className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            404
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            {notFound.title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-gray-400">{notFound.description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink to="/">{notFound.home}</ButtonLink>
            <Link to="/contact" className="text-sm text-gray-400 hover:text-white">
              {notFound.support}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
