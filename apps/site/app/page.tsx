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
import { Numbers } from '@/components/Numbers';
import { allTokens } from '@/lib/tokens';
import { COMPONENT_LIST } from '@/lib/docs';

const TOKEN_GROUPS: [string, string[]][] = [
  ['Colour', ['--px-color-']],
  ['Text', ['--px-text-']],
  ['Space', ['--px-space-']],
  ['Shadow', ['--px-shadow-']],
  ['Radius', ['--px-radius-']],
  ['Grid, size, font, border', ['--px-grid-', '--px-size-', '--px-font-', '--px-border-']],
];
const PACKAGES = [
  { name: '@pixxels/react', role: 'The components' },
  { name: '@pixxels/tokens', role: 'Colour, type, space and more, as CSS variables' },
  { name: '@pixxels/icons', role: 'The icon set' },
  { name: '@pixxels/web', role: 'Web components, for any framework' },
];

export default function Home() {
  const tokens = allTokens();
  const tokenGroups = TOKEN_GROUPS.map(([label, prefixes]) => ({
    label,
    count: tokens.filter((t) => prefixes.some((p) => t.name.startsWith(p))).length,
  }));
  const tokenTotal = tokenGroups.reduce((n, g) => n + g.count, 0);
  const componentGroups = [
    'Inputs',
    'Actions',
    'Navigation',
    'Display',
    'Feedback and overlays',
  ].map((label) => ({
    label,
    items: COMPONENT_LIST.filter((c) => c.cat === label).map((c) => c.name),
  }));
  return (
    <>
      <Hero />
      <Statement />
      <Numbers
        tokens={{ total: tokenTotal, groups: tokenGroups }}
        components={{ total: COMPONENT_LIST.length, groups: componentGroups }}
        packages={PACKAGES}
      />
      <TokenStory />
      <FoundationsSection />
      <ComponentsSection />
      <StatesSection />
      <ExamplesSection />
      <BuildersSection />
    </>
  );
}
