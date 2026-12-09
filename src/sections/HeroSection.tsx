import { CtaLink } from '../components/ui/CtaLink';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { Container } from '../components/layout/Container';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/contact';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.phoneInternational,
    siteConfig.whatsappMessage,
  );

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="bg-ink relative isolate min-h-[42rem] overflow-hidden text-white"
    >
      <ImageWithFallback
        src="/images/barbearia_black_white.png"
        alt="Imagem de Santos Barbearia em preto e branco"
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[100%_85%] grayscale"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/20" />

      <Container className="flex min-h-[42rem] items-center py-20">
        <div className="w-full max-w-2xl text-center sm:text-left">
          <p className="mb-5 text-xs font-normal tracking-[0.2em] text-white/80 uppercase sm:text-2xl">
            Bem-vindo à
          </p>

          <h1
            id="hero-title"
            className="font-display text-7xl leading-[0.85] font-semibold tracking-[-0.02em] uppercase sm:text-8xl lg:text-9xl"
          >
            Santos
            <span className="font-body mt-3 block text-xl font-normal uppercase sm:text-2xl">
              Barbearia
            </span>
          </h1>

          <div
            aria-hidden="true"
            className="maxd-w-80 mx-auto my-8 h-px w-full bg-white/60 sm:mx-0"
          />

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
            <CtaLink href={siteConfig.bookingURL} variant="light">
              Reservar Horário
            </CtaLink>
            <CtaLink href={whatsappUrl} target="_blank" variant="outline-light">
              Contactar via WhatsApp
            </CtaLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
