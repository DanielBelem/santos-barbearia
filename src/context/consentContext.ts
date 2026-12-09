import { createContext } from 'react';

export type ConsentContextValue = {
  consent: boolean | null;
  hasExternalConsent: boolean;
  isPreferencesOpen: boolean;
  acceptOptional: () => void;
  rejectOptional: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

export const ConsentContext = createContext<ConsentContextValue | null>(null);
