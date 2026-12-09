import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ConsentContext } from './consentContext';
import { CONSENT_STORAGE_KEY, readConsent, saveConsent } from '../utils/consentStorage';

type ConsentProviderProps = {
  children: ReactNode;
};

export function ConsentProvider({ children }: ConsentProviderProps) {
  const [consent, setConsent] = useState<boolean | null>(readConsent);

  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
        setConsent(readConsent());
      }
    }

    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  function updateConsent(value: boolean) {
    saveConsent(value);
    setConsent(value);
    setIsPreferencesOpen(false);
  }

  function acceptOptional() {
    updateConsent(true);
  }

  function rejectOptional() {
    updateConsent(false);
  }

  function openPreferences() {
    setIsPreferencesOpen(true);
  }

  function closePreferences() {
    setIsPreferencesOpen(false);
  }

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hasExternalConsent: consent === true,
        isPreferencesOpen,
        acceptOptional,
        rejectOptional,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}
