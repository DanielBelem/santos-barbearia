import type { ReactNode } from 'react';
import { siteConfig } from '../../config/site';
import { useConsent } from '../../hooks/useConsent';

type ConsentProtectedMapProps = {
  children: ReactNode;
};

export function ConsentProtectedMap({ children }: ConsentProtectedMapProps) {
  const { hasExternalConsent, acceptOptional } = useConsent();

  if (hasExternalConsent) {
    return <>{children}</>;
  }

  return (
    <div className="bg-paper border-line flex min-h-80 flex-col items-center justify-center border px-6 py-10 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-smoke mb-5 size-10"
      >
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>

      <h3 className="font-display text-ink text-3xl">A nossa localização</h3>

      <p className="text-smoke mt-3 max-w-sm text-sm leading-6">
        O mapa está desativado para proteger a sua privacidade. Ao autorizar o Google
        Maps, permite o carregamento de conteúdos externos, que poderão utilizar cookies e
        tratar dados relativos à sua navegação.
      </p>

      <button
        type="button"
        onClick={acceptOptional}
        className="border-ink bg-paper text-ink hover:bg-ink rounded-full mt-6 border px-6 py-3 text-sm font-semibold transition-colors hover:text-white"
      >
        Autorizar Google Maps
      </button>

      <a
        href={siteConfig.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-smoke mt-4 text-sm underline underline-offset-4"
      >
        Abrir diretamente no Google Maps
      </a>
    </div>
  );
}
