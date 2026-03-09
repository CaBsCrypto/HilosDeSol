import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import KeywordsStrip from '@/components/KeywordsStrip';
import Valores from '@/components/Valores';
import Proceso from '@/components/Proceso';
import Galeria from '@/components/Galeria';
import Filosofia from '@/components/Filosofia';
import Testimonios from '@/components/Testimonios';
import CTAFinal from '@/components/CTAFinal';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <KeywordsStrip />
      <Valores />
      <Galeria />
      <Proceso />
      <Filosofia />
      <Testimonios />
      <CTAFinal />
      <Footer />
    </main>
  );
}
