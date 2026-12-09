import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { useConsent } from '../../hooks/useConsent';

export function CookieBanner() {
  const { consent, isPreferencesOpen, acceptOptional, rejectOptional, closePreferences } =
    useConsent();

  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isPreferencesOpen) {
      headingRef.current?.focus();
    }
  }, [isPreferencesOpen]);

  if (consent !== null && !isPreferencesOpen) {
    return null;
  }

  const buttonClass =
    'border border-ink bg-paper rounded-full px-5 py-3 text-sm font-semibold ' +
    'text-ink cursor-pointer transition-colors hover:bg-ink hover:text-white';
  return (
    <aside
      aria-labelledby="cookie-banner-title"
      className="bg-paper fixed inset-x-0 bottom-0 z-[60] max-h-[85dvh] overflow-y-auto border-t border-black/10 shadow-2xl"
    >
      <div className="mx-auto max-w-6xl px-6 py-6 sm:py-8">
        <div className="flex items-start justify-between gap-4">
          <h2
            ref={headingRef}
            id="cookie-banner-title"
            tabIndex={-1}
            className="font-display text-ink text-3xl"
          >
            Preferências de Cookies
          </h2>

          {consent !== null ? (
            <button
              type="button"
              onClick={closePreferences}
              aria-label="Fechar preferências de cookies"
              className="text-smoke text-sm underline"
            >
              Fechar
            </button>
          ) : null}
        </div>

        <p className="text-smoke mt-3 max-w-3xl text-sm leading-6">
          Utilizamos armazenamento local para guardar as suas preferências. Com a sua
          autorização, utilizamos também conteúdos externos do Google Maps, que poderão
          recorrer a cookies e tratar dados relativos à sua navegação.
        </p>

        <div className="border-line mt-5 space-y-3 border-y py-4">
          <div className="flex items-center justify-between gap-4">
            <span className="text-ink text-sm font-semibold">
              Armazenamento necessário
            </span>

            <span className="text-smoke text-xs">Sempre ativo</span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-ink text-sm font-semibold">
              Conteúdos externos — Google Maps
            </span>

            <span className="text-smoke text-xs">
              {consent === true ? 'Autorizado' : 'Não autorizado'}
            </span>
          </div>
        </div>

        <p className="text-smoke mt-4 text-xs leading-5">
          Pode alterar ou retirar o seu consentimento a qualquer momento nas preferências
          de cookies. Consulte a nossa{' '}
          <Link to="/informacoes-legais#cookies" className="underline underline-offset-4">
            Política de Cookies
          </Link>
          .
        </p>

        <div className="mt-5 grid gap-3 sm:flex">
          <button type="button" onClick={rejectOptional} className={buttonClass}>
            Rejeitar opcionais
          </button>

          <button type="button" onClick={acceptOptional} className={buttonClass}>
            Aceitar opcionais
          </button>
        </div>
      </div>
    </aside>
  );
}
