export const legalConfig = {
  legalName: 'Magal Abreu', // TODO: Confirmar nome fiscal do prestador
  taxId: 'NIF ou NIPC', // TODO: Confirmar NIF ou NIPC
  email: 'email da barbershop', // TODO: Confirmar email oficial

  complaintsBookUrl: 'https://www.livroreclamacoes.pt/',

  disputeResolution: {
    name: 'Centro de Informação de Consumo e Arbitragem do Porto (CICAP)',
    address: 'Rua Damião de Góis, n.º 31, Loja 6, 4050-225 Porto',
    phone: '225 508 349',
    email: 'cicap@cicap.pt',
    url: 'https://cicap.pt/',
  },

  privacy: {
    cnpdUrl: 'https://www.cnpd.pt/',
    googlePrivacyUrl: 'https://policies.google.com/privacy?hl=pt-PT',
    googleCookiesUrl: 'https://policies.google.com/technologies/cookies?hl=pt-PT',
    netlifyPrivacyUrl: 'https://www.netlify.com/privacy/',
    whatsappPrivacyUrl: 'https://www.whatsapp.com/legal/privacy-policy-eea',
  },
} as const;
