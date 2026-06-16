import { Loader2 } from 'lucide-react';

export function PageLoader() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-label="Carregando página"
    >
      <Loader2 className="h-8 w-8 animate-spin text-brand-500" aria-hidden="true" />
      <span className="sr-only">Carregando...</span>
    </div>
  );
}
