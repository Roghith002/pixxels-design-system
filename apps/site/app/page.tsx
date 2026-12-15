import { Hero } from '@/components/Hero';
import { Paths, TokenDemo, Foundations } from '@/components/Sections1';
import { Components, Ribbon, Examples } from '@/components/Sections2';
import { StatesSection } from '@/components/States';
import { ExamplesSection } from '@/components/Examples';
import { TokenStory } from '@/components/TokenStory';
import { ComponentsSection } from '@/components/Components';
import { Foundations as FoundationsSection } from '@/components/Foundations';
import { BuildersSection } from '@/components/Builders';
import { Statement } from '@/components/Statement';

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <TokenStory />
      <FoundationsSection />
      <ComponentsSection />
      <StatesSection />
      <ExamplesSection />
      <BuildersSection />
    </>
  );
}
