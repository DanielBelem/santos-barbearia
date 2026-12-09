import { siteConfig } from '../../config/site';
import { Container } from './Container';
import { Link } from 'react-router';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-line bg-paper border-t text-center sm:py-7">
      <Container>
        <div className="border-line text-smoke mt-12 flex flex-col justify-center gap-4 border-t pt-6 text-xs sm:flex-row">
          <Link to="/informacoes-legais">Informações Legais</Link>

          <p>
            © {currentYear} {siteConfig.name}.
          </p>

          <a
            href="https://www.livroreclamacoes.pt/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Livro de Reclamações
          </a>
        </div>
        <div className=" "></div>
      </Container>
    </footer>
  );
}
