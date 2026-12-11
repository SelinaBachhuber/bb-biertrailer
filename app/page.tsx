import type { Metadata } from 'next';
import AboutSection from './components/sections/AboutSection';
import ProductSection from './components/sections/ProductSection';
import ServiceSection from './components/sections/ServiceSection';
import CTA from './components/CTA';
import Hero from './components/Hero';

const homePageDescription =
  "Miete BB's Biertrailer in Dietfurt an der Altmühl: mobiler Ausschankwagen mit Stehtischen oder Zapfanlage, auf Wunsch mit Personal. Jetzt unverbindlich anfragen.";

export const metadata: Metadata = {
  title: {
    absolute: "Ausschankwagen in Dietfurt mieten | BB's Biertrailer",
  },
  description: homePageDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: '/',
    siteName: "BB's Biertrailer",
    title: "Ausschankwagen in Dietfurt mieten | BB's Biertrailer",
    description: homePageDescription,
  },
  twitter: {
    card: 'summary',
    title: "Ausschankwagen in Dietfurt mieten | BB's Biertrailer",
    description: homePageDescription,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductSection />
      <ServiceSection />
      <AboutSection />
      <CTA />
    </>
  );
}
