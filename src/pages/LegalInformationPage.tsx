import { Container } from '../components/layout/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { legalConfig } from '../config/legal';
import { siteConfig } from '../config/site';
import { useConsent } from '../hooks/useConsent';

export function LegalInformationPage() {
  const { address } = siteConfig;
  const { disputeResolution, privacy } = legalConfig;

  const headingClass = 'font-display text-center text-3xl text-ink';
  const contentClass = 'mt-4 space-y-3 text-left leading-7 text-smoke';
  const linkClass = 'underline underline-offset-4 hover:text-ink';
  const { openPreferences } = useConsent();

  return (
    <main className="bg-paper py-16 sm:py-16">
      <Container className="mx-auto max-w-4xl">
        <SectionHeading as="h1" eyebrow={''} title="Informações Legais" centered />

        <div className="mx-auto mt-12 max-w-3xl space-y-12">
          <section id="identificacao" className="scroll-mt-24">
            <h2 className={headingClass}>Identificação do Prestador de Serviços</h2>

            <div className={contentClass}>
              <p>
                <strong>Nome comercial:</strong> {siteConfig.name}
              </p>

              <p>
                <strong>Nome fiscal:</strong> {legalConfig.legalName || 'Por confirmar'}
              </p>

              <p>
                <strong>NIF:</strong> {legalConfig.taxId || 'Por confirmar'}
              </p>

              <p>
                <strong>Morada:</strong> {address.street}, {address.postalCode}{' '}
                {address.city}, {address.country}
              </p>

              <p>
                <strong>Telefone:</strong>{' '}
                <a href={`tel:+${siteConfig.phoneInternational}`} className={linkClass}>
                  {siteConfig.phoneDisplay}
                </a>
                {' — Chamada para rede móvel nacional.'}
              </p>

              <p>
                <strong>Email:</strong> {legalConfig.email || 'Por confirmar'}
              </p>
            </div>
          </section>

          <section id="reclamacoes" className="scroll-mt-24">
            <h2 className={headingClass}>Livro de Reclamações</h2>

            <div className={contentClass}>
              <p>
                O consumidor pode apresentar uma reclamação através da plataforma oficial
                do Livro de Reclamações Eletrónico.
              </p>

              <a
                href={legalConfig.complaintsBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                www.livroreclamacoes.pt
              </a>
            </div>
          </section>

          <section id="ral" className="scroll-mt-24">
            <h2 className={headingClass}>Resolução Alternativa de Litígios (RAL)</h2>

            <div className={contentClass}>
              <p>
                Nos termos da Lei n.º 144/2015, de 8 de setembro, em caso de litígio de
                consumo, o consumidor pode recorrer à entidade de resolução alternativa de
                litígios competente:
              </p>

              <p className="text-ink font-semibold">{disputeResolution.name}</p>

              <p>
                <strong>Morada:</strong> {disputeResolution.address}
              </p>

              <p>
                <strong>Telefone:</strong> {disputeResolution.phone}
              </p>

              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${disputeResolution.email}`} className={linkClass}>
                  {disputeResolution.email}
                </a>
              </p>

              <p>
                <strong>Website:</strong>{' '}
                <a
                  href={disputeResolution.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  www.cicap.pt
                </a>
              </p>
            </div>
          </section>

          <section id="precos" className="scroll-mt-24">
            <h2 className={headingClass}>Política de Preços</h2>

            <div className={contentClass}>
              <p>
                Os preços apresentados correspondem ao valor total a pagar pelo
                consumidor, incluindo os impostos legalmente aplicáveis.
              </p>

              <p>
                Para esclarecimentos sobre os preços e serviços disponíveis, o consumidor
                poderá contactar diretamente a {siteConfig.name}.
              </p>
            </div>
          </section>

          <section id="privacidade" className="scroll-mt-24">
            <h2 className={headingClass}>Proteção de Dados e Privacidade</h2>

            <div className={contentClass}>
              <p>
                O presente website tem caráter informativo e destina-se à apresentação dos
                serviços, profissionais e contactos da {siteConfig.name}.
              </p>

              <p>
                O website não disponibiliza funcionalidades de criação de contas,
                pagamentos ou reservas diretas.
              </p>

              <h3 className="text-ink font-semibold">Contactos e pedidos de marcação</h3>

              <p>
                Os pedidos de marcação e esclarecimento são realizados através de telefone
                ou WhatsApp. Os dados fornecidos nestes contactos, nomeadamente o nome,
                número de telefone e conteúdo das mensagens, destinam-se à gestão dos
                pedidos e à prestação dos serviços solicitados.
              </p>

              <p>
                O tratamento destes dados poderá ser necessário para diligências
                pré-contratuais, execução de contratos ou cumprimento de obrigações
                legais.
              </p>

              <p>
                A utilização do WhatsApp está também sujeita à respetiva{' '}
                <a
                  href={privacy.whatsappPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  política de privacidade
                </a>
                .
              </p>

              <h3 className="text-ink font-semibold">Alojamento do website</h3>

              <p>
                O website encontra-se alojado na plataforma Netlify, que poderá tratar
                dados técnicos, como endereços IP e informações relativas aos pedidos de
                acesso, para disponibilização, segurança e funcionamento do serviço.
              </p>

              <p>
                Para mais informações, consulte a{' '}
                <a
                  href={privacy.netlifyPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  política de privacidade da Netlify
                </a>
                .
              </p>

              <h3 className="text-ink font-semibold">Conservação dos dados</h3>

              <p>
                Os dados pessoais são conservados durante o período necessário às
                finalidades para as quais foram recolhidos, sem prejuízo dos prazos de
                conservação legalmente aplicáveis.
              </p>

              <h3 className="text-ink font-semibold">Direitos dos titulares dos dados</h3>

              <p>
                Nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD), os
                titulares podem exercer os direitos de acesso, retificação, apagamento,
                limitação, oposição e portabilidade dos dados, quando legalmente
                aplicáveis, bem como retirar o consentimento quando o tratamento nele se
                baseie.
              </p>

              <p>
                Para exercer estes direitos, o titular poderá utilizar os contactos
                indicados na presente página.
              </p>

              <p>
                O titular tem ainda o direito de apresentar uma reclamação junto da{' '}
                <a
                  href={privacy.cnpdUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Comissão Nacional de Proteção de Dados (CNPD)
                </a>
                .
              </p>
            </div>
          </section>

          <section id="cookies" className="scroll-mt-24">
            <h2 className={headingClass}>Política de Cookies</h2>

            <div className={contentClass}>
              <p>
                Os cookies são pequenos ficheiros armazenados no dispositivo do utilizador
                durante a navegação. Existem também outras tecnologias de armazenamento
                local com finalidades semelhantes.
              </p>

              <h3 className="text-ink font-semibold">
                Armazenamento estritamente necessário
              </h3>

              <p>
                Este website utiliza armazenamento local para guardar as preferências de
                consentimento do utilizador, evitando solicitar repetidamente a mesma
                decisão.
              </p>

              <p>
                As preferências são guardadas através da chave santos-barbearia:consent e
                são consideradas válidas durante 180 dias, salvo alteração das mesmas ou
                atualização da política de consentimento.
              </p>

              <h3 className="text-ink font-semibold">Cookies e conteúdos de terceiros</h3>

              <p>
                O website integra o serviço Google Maps para apresentar a localização da
                Santos Barbearia.
              </p>

              <p>
                O mapa incorporado encontra-se bloqueado por defeito e apenas é carregado
                após consentimento expresso do utilizador.
              </p>

              <p>
                Quando autorizado, o Google Maps poderá utilizar cookies e tratar dados
                técnicos, nomeadamente o endereço IP e informações relativas ao
                dispositivo e à navegação.
              </p>

              <p>
                As finalidades e os períodos de conservação associados aos cookies de
                terceiros dependem do serviço utilizado. Para mais informações, consulte:
              </p>

              <ul className="list-inside list-disc space-y-2">
                <li>
                  <a
                    href={privacy.googlePrivacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Política de Privacidade da Google
                  </a>
                </li>

                <li>
                  <a
                    href={privacy.googleCookiesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Como a Google utiliza cookies
                  </a>
                </li>
              </ul>

              <h3 className="text-ink font-semibold">
                Gestão e revogação do consentimento
              </h3>

              <p>
                O utilizador pode aceitar, rejeitar ou alterar as suas preferências a
                qualquer momento, sem comprometer o acesso às restantes funcionalidades do
                website.
              </p>

              <p>
                A retirada do consentimento impede novos carregamentos do mapa incorporado
                e não afeta a licitude do tratamento realizado anteriormente.
              </p>

              <p>
                Os cookies anteriormente armazenados por terceiros podem ser eliminados
                através das definições de privacidade do navegador.
              </p>

              <button
                type="button"
                onClick={openPreferences}
                className="border-ink bg-paper text-ink hover:bg-ink mx-auto mt-4 block cursor-pointer rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:text-white"
              >
                Gerir Preferências de Cookies
              </button>
            </div>
          </section>

          <section id="comunicacoes" className="scroll-mt-24">
            <h2 className={headingClass}>Comunicações Telefónicas</h2>

            <div className={contentClass}>
              <p>
                Nos termos do Decreto-Lei n.º 59/2021, de 14 de julho, informa-se que as
                chamadas para o número
                {` ${siteConfig.phoneDisplay} `}
                correspondem a chamadas para a rede móvel nacional, sendo o respetivo
                custo determinado pelo tarifário contratado pelo utilizador junto do seu
                operador de telecomunicações.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
