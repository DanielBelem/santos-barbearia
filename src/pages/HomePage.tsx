import { AboutSection } from '../sections/AboutSection';
import { HeroSection } from '../sections/HeroSection';
import { LocationSection } from '../sections/LocationSection';
import { ServicesSection } from '../sections/ServicesSection';
import { TeamSection } from '../sections/TeamSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TeamSection />
      <LocationSection />
    </main>
  );
}
