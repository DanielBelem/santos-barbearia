import { useContext } from 'react';
import { ConsentContext } from '../context/consentContext';

export function useConsent() {
  const context = useContext(ConsentContext);

  if (!context) {
    throw new Error('useConsent must be used within a ConsentProvider.');
  }

  return context;
}
