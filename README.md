# Santos Barbearia

Website desenvolvido em regime freelance para a Santos Barbearia, em São Mamede de Infesta. Quem visita o site pode consultar o preçário, conhecer os profissionais e seguir diretamente para a plataforma de marcações da barbearia.

[Visitar o website ↗](https://santos-barbearia.netlify.app)

![Pré-visualização do website da Santos Barbearia](./public/images/preview.png)

## O projeto

O trabalho abrangeu a recolha de requisitos, a organização do conteúdo, o desenvolvimento da interface e a publicação do site. A página principal reúne a informação necessária para planear uma visita, desde o preço de um corte até ao horário e às indicações para chegar à barbearia.

A marcação decorre na plataforma que a equipa já utiliza. O site encaminha o cliente para essa plataforma e disponibiliza o WhatsApp e o telefone para contacto direto.

## Experiência do cliente

- **Serviços e preços.** O cliente pode explorar os serviços por categoria ou expandir o preçário para consultar os valores em conjunto. Os serviços com preço variável apresentam a indicação «Desde».
- **Perfis da equipa.** Cada profissional tem um perfil com fotografia, biografia e especialidades. O perfil abre sobre a página, permitindo regressar à equipa sem perder o ponto de leitura.
- **Localização e privacidade.** A morada, o horário e a ligação para obter direções estão disponíveis de imediato. O mapa incorporado só é carregado quando o visitante autoriza conteúdos externos.

## Implementação

A aplicação usa **React, TypeScript, Tailwind CSS e Vite**. O React Router gere a página principal e a página de informações legais. O conteúdo é servido como um site estático.

| Decisão | Aplicação no projeto |
| --- | --- |
| Conteúdo tipado | Os cartões e o preçário leem a mesma lista de serviços. Os preços são guardados em cêntimos e apresentados em euros com `Intl.NumberFormat('pt-PT')`. |
| Configuração do negócio centralizada | A morada, o horário, os contactos e o destino das marcações estão reunidos em `src/config/site.ts`. |
| Elementos nativos de HTML | O preçário usa `<details>` e `<summary>`. Os perfis usam `<dialog>` com `showModal()`, incluindo fecho pela tecla Escape. |
| Consentimento partilhado | O banner e o mapa consultam o mesmo estado através de React Context. A preferência fica guardada em `localStorage` e expira ao fim de 180 dias. |

## Executar localmente

Com **Node.js 24.x** e **npm** instalados, executar na raiz do repositório:

```bash
npm ci
npm run dev
```

Abrir o endereço indicado pelo Vite no terminal.

## Testes e validação

```bash
npm run check
```

O comando verifica a formatação com Prettier, executa o ESLint e os testes com Vitest e, por fim, verifica os tipos de TypeScript e gera a versão de produção.

Os testes unitários em `src/utils/contact.test.ts` cobrem a normalização de números de telefone, a construção de ligações `tel:`, a codificação da mensagem de WhatsApp e a rejeição de um número vazio.

| Comando | Finalidade |
| --- | --- |
| `npm run test:run` | Executar os testes uma vez |
| `npm run build` | Verificar os tipos e gerar os ficheiros de produção em `dist/` |
| `npm run preview` | Servir localmente a última versão de produção gerada |

### Âmbito dos testes

O site tem um âmbito institucional e encaminha as marcações para uma plataforma externa. A lógica de negócio local é reduzida, e os testes automatizados atuais concentram-se na geração de ligações de contacto.

A principal lacuna é a cobertura das interações da interface. A prioridade é testar o consentimento do mapa, verificando que o Google Maps só é carregado após autorização e que a escolha do visitante é respeitada em visitas posteriores.
