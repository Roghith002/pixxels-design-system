import Hero from '@/components/Hero';
import Arc from '@/components/Arc';
import { Path, SameToken, Foundations, Families } from '@/components/SectionsA';
import { Examples, States, Built, WhatsNew, Steps, Cta, Footer } from '@/components/SectionsB';
import Motion from '@/components/Motion';
import './home.css';
import './home2.css';
export default function Home() {
  return (
    <main>
      <Motion />
      <Hero />
      <Path />
      <SameToken />
      <Foundations />
      <Families />
      <Arc />
      <Examples />
      <States />
      <Built />
      <WhatsNew />
      <Steps />
      <Cta />
      <Footer />
    </main>
  );
}
