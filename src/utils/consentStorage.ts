export const CONSENT_STORAGE_KEY = 'santos-barbearia:consent';

const CONSENT_VERSION = 1;
const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;

type StoredConsent = {
  version: number;
  externalContent: boolean;
  updatedAt: number;
};

export function readConsent(): boolean | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);

    if (!raw) {
      return null;
    }

    const consent = JSON.parse(raw) as StoredConsent | null;

    if (
      !consent ||
      consent.version !== CONSENT_VERSION ||
      typeof consent.externalContent !== 'boolean' ||
      typeof consent.updatedAt !== 'number' ||
      !Number.isFinite(consent.updatedAt) ||
      consent.updatedAt > Date.now() ||
      Date.now() - consent.updatedAt >= CONSENT_MAX_AGE
    ) {
      return null;
    }

    return consent.externalContent;
  } catch {
    return null;
  }
}

export function saveConsent(externalContent: boolean): void {
  const consent: StoredConsent = {
    version: CONSENT_VERSION,
    externalContent,
    updatedAt: Date.now(),
  };

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // O consentimento continua válido na sessão atual,
    // mesmo que o armazenamento local esteja indisponível.
  }
}
