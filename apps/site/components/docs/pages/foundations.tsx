import Link from 'next/link';
import type { CSSProperties } from 'react';
import CodeBlock from '../CodeBlock';
import IconGrid from '../IconGrid';
import {
  FigmaMap,
  FigmaOnly,
  IconColour,
  IconSizes,
  IconWeights,
  IconWithText,
  LabelPair,
  MeaningPair,
  SizePair,
  WeightPair,
} from '../IconScenes';
import ColourPlayground from '../ColourPlayground';
import { DoDont, H2, H3, Note, PageHead, Why } from '../parts';
import PageFrame from '../PageFrame';
import {
  GroupScene,
  InsideScene,
  LargeScene,
  MediumScene,
  RhythmScene,
  SmallScene,
} from '../SpaceScenes';
import {
  ButtonPair,
  CornerPair,
  FocusScene as RadiusFocus,
  FullScene as RadiusFull,
  LargeScene as RadiusLarge,
  MatchScene as RadiusMatch,
  MediumScene as RadiusMedium,
  NestedPair,
  NestedScene as RadiusNested,
  SmallScene as RadiusSmall,
} from '../RadiusScenes';
import {
  EdgePair,
  GroupPair,
  HighScene as ElevationHigh,
  HoverScene as ElevationHover,
  LayersScene as ElevationLayers,
  LowScene as ElevationLow,
  MediumScene as ElevationMedium,
  MenuPair,
  SeparateScene as ElevationSeparate,
  UpScene as ElevationUp,
} from '../ElevationScenes';
import TypeScenes from '../TypeScenes';
import { Tile } from './home';
import { byPrefix, colourRoles } from '@/lib/tokens';
import { contrast } from '@/lib/palette';

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const v = (name: string) => `var(--px-color-${name})`;

export function FoundationsHome() {
  return (
    <PageFrame
      group="Foundations"
      title="Foundations"
      desc="The decisions behind every Pixxels component: colour, type, space, shape and depth."
      scene="foundations"
    >
      <p>
        Foundations are the small, shared rules that make screens feel like one product. Each one is
        stored as design tokens, so Figma and code use exactly the same values.
      </p>
      <H2>Styles</H2>
      <div className="dx-tiles">
        <Tile
          href="/docs/foundations/colour/"
          title="Colour"
          desc="Ramps, and the roles components use."
          art={[200, 400, 600, 800].map((n) => (
            <i key={n} className="dx-sq" style={{ background: `var(--px-color-primary-${n})` }} />
          ))}
        />
        <Tile
          href="/docs/foundations/typography/"
          title="Typography"
          desc="Type styles, sizes and weights."
          art={<span className="dx-aa">Aa</span>}
        />
        <Tile
          href="/docs/foundations/spacing/"
          title="Spacing"
          desc="One scale for every gap."
          art={[8, 16, 24, 40].map((n) => (
            <i key={n} className="dx-bar" style={{ width: n * 1.4 }} />
          ))}
        />
        <Tile
          href="/docs/foundations/radius/"
          title="Radius"
          desc="Corners from sharp to round."
          art={['xs', 'md', 'xl'].map((n) => (
            <i key={n} className="dx-rd" style={{ borderRadius: `var(--px-radius-${n})` }} />
          ))}
        />
        <Tile
          href="/docs/foundations/elevation/"
          title="Elevation"
          desc="Shadows that show layers."
          art={['sm', 'lg'].map((n) => (
            <i key={n} className="dx-el" style={{ boxShadow: `var(--px-shadow-down-${n})` }} />
          ))}
        />
        <Tile
          href="/docs/foundations/icons/"
          title="Icons"
          desc="Phosphor icons in Pixxels sizes."
          art={<span className="dx-aa">★</span>}
        />
      </div>
      <H2>Guides</H2>
      <div className="dx-tiles">
        <Tile
          href="/docs/foundations/theming/"
          title="Colour playground"
          desc="Re-colour the system with your brand."
          art={['#0f766e', '#be123c', 'var(--px-color-primary-500)'].map((c) => (
            <i key={c} className="dx-sq" style={{ background: c, borderRadius: '50%' }} />
          ))}
        />
        <Tile
          href="/docs/tokens/"
          title="All tokens"
          desc="Every token, searchable and copyable."
          art={<span className="dx-tk">--px-color-primary</span>}
        />
      </div>
    </PageFrame>
  );
}

/* -------------------------------------------------------------- Colour */
/* ---------------------------------------------------------- Typography */
const STYLE_ORDER = ['display', 'heading', 'title', 'body', 'label'];
const SIZES = ['lg', 'md', 'sm'] as const;
const SIZE_NAME = { lg: 'Large', md: 'Medium', sm: 'Small' } as const;
const SAMPLES: Record<string, string> = {
  display: 'Display',
  heading: 'Heading',
  title: 'Title',
  body: 'Body',
  label: 'Label',
};
const TDD = 'Do and don’t';

const GROUP_USE: Record<string, { use: string; where: string }> = {
  display: {
    use: 'The biggest text on a screen. Use it once per screen, for a welcome, a hero line or a large number.',
    where: 'Landing screens, empty states, big figures',
  },
  heading: {
    use: 'Titles of pages and major sections. These set the outline of a screen and should follow heading order.',
    where: 'Page titles, section titles',
  },
  title: {
    use: 'Titles inside components, where a heading would be too large. They label a block of content.',
    where: 'Card titles, dialog titles, list headers',
  },
  body: {
    use: 'Everything that is read as sentences. Medium is the default for interface text.',
    where: 'Paragraphs, descriptions, table cells, inputs',
  },
  label: {
    use: 'Short text that names or tags something. Labels stay on one line.',
    where: 'Buttons, field labels, tabs, badges',
  },
};

type TStyle = { name: string; size: string; line: string; weight: string; strong: string };

function typeStyles(): TStyle[] {
  const t = byPrefix('--px-text-');
  const get = (n: string, k: string) =>
    t.find((x) => x.name === `--px-text-${n}-${k}`)?.resolved ?? '';
  return STYLE_ORDER.flatMap((g) =>
    SIZES.map((s) => ({
      name: `${g}-${s}`,
      size: get(`${g}-${s}`, 'size'),
      line: get(`${g}-${s}`, 'line-height'),
      weight: get(`${g}-${s}`, 'weight'),
      strong: get(`${g}-${s}`, 'weight-emphasized'),
    })),
  );
}

const WEIGHT_NAME: Record<string, string> = {
  '400': 'Regular',
  '500': 'Medium',
  '600': 'Semibold',
  '700': 'Bold',
};
const tx = (n: string, strong = false): CSSProperties => ({
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
});

/** One line of a scene, with the style it uses named beside it. */
function Line({ n, strong, children }: { n: string; strong?: boolean; children: React.ReactNode }) {
  return (
    <div className="dx-tg__line">
      <div style={tx(n, strong)}>{children}</div>
      <code>
        {n}
        {strong ? ' · emphasised' : ''}
      </code>
    </div>
  );
}

export function Typography() {
  const styles = typeStyles();
  const hex = (n: string) =>
    colourRoles().find((x) => x.name === `--px-color-${n}`)?.resolved ?? '#000000';
  const pairs: [string, string, string][] = [
    ['surface-container-lowest', 'on-surface', 'Primary text'],
    ['surface-container-lowest', 'on-surface-variant', 'Secondary text'],
    ['surface-container-lowest', 'primary', 'Links'],
    ['background', 'on-surface-variant', 'Secondary text on the page'],
  ];
  return (
    <PageFrame
      group="Foundations"
      title="Typography"
      desc="The typeface, the type styles and how to use them."
      scene="typography"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['Typeface', 'How the scale works', 'Principles'],
        },
        { id: 'styles', label: 'Styles', h2: ['Display', 'Heading', 'Title', 'Body', 'Label'] },
        { id: 'usage', label: 'Usage', h2: ['Choosing a style', 'Emphasis', TDD] },
        { id: 'accessibility', label: 'Accessibility', h2: ['Reading rules', 'Text contrast'] },
        { id: 'code', label: 'Code', h2: ['Use type in code'] },
      ]}
    >
      <p>
        Pixxels uses Nunito Sans for everything, with Roboto Mono for code. There are five groups of
        styles (display, heading, title, body and label), each in large, medium and small. Every
        style has a regular and an emphasised weight.
      </p>
      <Why>
        One typeface keeps every screen in the same voice, and it only has to load once. Nunito Sans
        has open, rounded letters that stay clear at small sizes, which matters in dense tables and
        forms. Five groups in three sizes cover every screen, so nobody has to invent a new size.
      </Why>

      <H2>Typeface</H2>
      <div className="dx-spec">
        <div className="dx-spec__aa" aria-hidden="true">
          Aa
        </div>
        <div className="dx-spec__txt">
          <b>Nunito Sans</b>
          <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p>abcdefghijklmnopqrstuvwxyz 0123456789</p>
          <ul>
            {[400, 500, 600, 700].map((w) => (
              <li key={w} style={{ fontWeight: w }}>
                {WEIGHT_NAME[w]}
                <small>{w}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p>
        Code, tokens and keyboard keys use Roboto Mono. Nothing else is mixed in. If Nunito Sans
        can’t load, the system font takes over so text stays readable.
      </p>

      <H2>How the scale works</H2>
      <p>
        Each group has a job. Inside a group, large, medium and small change the size and nothing
        else. The sizes are a fixed set chosen by hand, so there is no formula to apply.
      </p>
      <div className="dx-tg__groups">
        {STYLE_ORDER.map((g) => {
          const row = styles.filter((s) => s.name.startsWith(`${g}-`));
          return (
            <div key={g} className="dx-tg__group">
              <div className="dx-tg__aa" aria-hidden="true" style={tx(`${g}-md`)}>
                Aa
              </div>
              <div>
                <b>{cap(g)}</b>
                <span>{GROUP_USE[g].where}</span>
              </div>
              <em>{row.map((r) => r.size.replace('px', '')).join(' · ')}</em>
            </div>
          );
        })}
      </div>

      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Read first</b>
          <span>
            Type is there to be read. Sizes, weights and spacing are chosen so that text is easy to
            scan before it is pretty.
          </span>
        </li>
        <li>
          <b>One voice</b>
          <span>
            One typeface and a small set of styles keep every screen sounding like the same product.
          </span>
        </li>
        <li>
          <b>Style by job</b>
          <span>
            Pick a style for what the text does, not for how big you want it. The style carries the
            size, line height and weight together.
          </span>
        </li>
      </ul>

      {STYLE_ORDER.flatMap((g) => [
        <H2 key={`${g}-h`}>{cap(g)}</H2>,
        <p key={`${g}-p`}>{GROUP_USE[g].use}</p>,
        <div key={`${g}-r`} className="dx-tg__rows">
          {styles
            .filter((s) => s.name.startsWith(`${g}-`))
            .map((s) => (
              <div key={s.name} className="dx-tg__row">
                <div className="dx-tg__meta">
                  <code>{s.name}</code>
                  <span>
                    {s.size} / {s.line}
                  </span>
                </div>
                <div className="dx-tg__pair">
                  <p style={tx(s.name)}>{SAMPLES[g]}</p>
                  <p style={tx(s.name, true)}>{SAMPLES[g]}</p>
                </div>
                <div className="dx-tg__w">
                  <span>{WEIGHT_NAME[s.weight]}</span>
                  <span>{WEIGHT_NAME[s.strong]}</span>
                </div>
              </div>
            ))}
        </div>,
      ])}

      <H2>Choosing a style</H2>
      <p>
        Pick the style by the job the text does, not by how big you want it. If a style looks too
        big or too small, the fix is a different style, never a custom size.
      </p>
      <TypeScenes />

      <H2>Emphasis</H2>
      <p>
        Emphasis is built into every style. Use the emphasised weight to pick out one thing in a
        line, such as a selected item or a key value. Don’t switch to a bigger style for emphasis.
      </p>
      <div className="dx-tg__emph">
        {[
          ['body-md', 'Order total', '$128.40'],
          ['title-md', 'Notifications', '3 new'],
          ['label-md', 'Plan', 'Pro'],
        ].map(([n, a, b]) => (
          <div key={n} className="dx-tg__erow">
            <code>{n}</code>
            <p style={tx(n)}>
              {a} <span style={tx(n, true)}>{b}</span>
            </p>
          </div>
        ))}
      </div>

      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Use a heading style for a title. It keeps the outline of the page clear.',
          children: (
            <div className="dx-tg__dd">
              <p style={tx('heading-sm')}>Billing</p>
              <p style={tx('body-md')}>Manage your plan and invoices.</p>
            </div>
          ),
        }}
        dont={{
          title: 'Make body text bold to fake a title.',
          children: (
            <div className="dx-tg__dd">
              <p style={{ ...tx('body-md'), fontWeight: 700 }}>Billing</p>
              <p style={tx('body-md')}>Manage your plan and invoices.</p>
            </div>
          ),
        }}
      />
      <DoDont
        doIt={{
          title: 'Write in sentence case. It is easier to read.',
          children: (
            <div className="dx-tg__dd">
              <p style={tx('label-lg', true)}>Save changes</p>
            </div>
          ),
        }}
        dont={{
          title: 'Set labels in all capitals.',
          children: (
            <div className="dx-tg__dd">
              <p style={{ ...tx('label-lg', true), textTransform: 'uppercase' }}>Save changes</p>
            </div>
          ),
        }}
      />

      <H2>Reading rules</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Sizes</b>
          <span>
            Use body medium (14px) or larger for anything people must read. The 10px label small is
            only for short tags and counters, such as a badge.
          </span>
        </li>
        <li>
          <b>Heading order</b>
          <span>
            Use one h1 per page and go down one level at a time. Choose the style for how it looks
            and the heading level for where it sits in the outline.
          </span>
        </li>
        <li>
          <b>Line length</b>
          <span>
            Keep paragraphs between 60 and 80 characters wide. Longer lines are tiring to follow.
          </span>
        </li>
        <li>
          <b>Capitals</b>
          <span>Write in sentence case. Use capitals only for acronyms.</span>
        </li>
        <li>
          <b>Truncation</b>
          <span>
            Let text wrap. If it must be cut, show the full text on hover or in a detail view.
          </span>
        </li>
        <li>
          <b>Zoom</b>
          <span>
            People change their browser text size, so size boxes with padding and gaps, not fixed
            heights.
          </span>
        </li>
      </ul>

      <H2>Text contrast</H2>
      <p>
        Body text needs a contrast ratio of at least 4.5:1. These are the text colours Pixxels uses,
        worked out from the real token values.
      </p>
      <div className="dx-tg__con">
        {pairs.map(([bg, fg, label]) => {
          const r = contrast(hex(bg), hex(fg));
          return (
            <div key={`${bg}-${fg}`} className="dx-tg__crow">
              <div
                className="dx-tg__csample"
                style={{ background: v(bg), color: v(fg), ...tx('body-md', true) }}
              >
                {label}
              </div>
              <span>
                <code>{fg}</code> on <code>{bg}</code>
              </span>
              <em>
                {r.toFixed(1)}:1 · {r >= 4.5 ? 'Passes' : 'Large text only'}
              </em>
            </div>
          );
        })}
      </div>

      <H2>Use type in code</H2>
      <p>
        Each style has four tokens: size, line height, weight and emphasised weight. The names
        follow one pattern, <code>--px-text-[group]-[size]-[property]</code>.
      </p>
      <CodeBlock
        lang="css"
        code={`.card-title {
  font-family: var(--px-font-family);
  font-size: var(--px-text-title-md-size);
  line-height: var(--px-text-title-md-line-height);
  font-weight: var(--px-text-title-md-weight-emphasized);
}`}
      />
      <p>Components from the React package already use these tokens, so they need no setup.</p>
      <CodeBlock
        lang="tsx"
        code={`import '@pixxels/tokens/tokens.css';

export function Welcome() {
  return (
    <h1
      style={{
        fontSize: 'var(--px-text-heading-lg-size)',
        lineHeight: 'var(--px-text-heading-lg-line-height)',
        fontWeight: 'var(--px-text-heading-lg-weight)',
      }}
    >
      Welcome back
    </h1>
  );
}`}
      />
    </PageFrame>
  );
}

const SPACE_BANDS = [
  {
    id: 'Small',
    range: '0 to 8px',
    test: (n: number) => n <= 8,
    use: 'The inside of compact things: the gap between an icon and its label, padding in a badge, the space between buttons in a group.',
  },
  {
    id: 'Medium',
    range: '10 to 24px',
    test: (n: number) => n > 8 && n <= 24,
    use: 'Padding in cards and fields, and the space between a block of text and the action under it.',
  },
  {
    id: 'Large',
    range: '32px and up',
    test: (n: number) => n > 24,
    use: 'The space between sections, page margins and the room around hero content.',
  },
] as const;

export function Spacing() {
  const s = byPrefix('--px-space-');
  const px = (t: { resolved: string }) => parseInt(t.resolved, 10);
  const STRIP = [4, 8, 12, 16, 24, 32, 48, 64];
  const sceneFor: Record<string, React.ReactNode> = {
    Small: <SmallScene />,
    Medium: <MediumScene />,
    Large: <LargeScene />,
  };
  return (
    <PageFrame
      group="Foundations"
      title="Spacing"
      desc="The spacing scale, and how to choose a space."
      scene="spacing"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['How the scale works', 'Naming and units', 'Principles'],
        },
        { id: 'scale', label: 'Scale', h2: SPACE_BANDS.map((b) => b.id) },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['Group by closeness', 'Inside and between', 'Keep a rhythm', TDD],
        },
        {
          id: 'accessibility',
          label: 'Accessibility',
          h2: ['Target size', 'Space between targets', 'Zoom and text spacing'],
        },
        { id: 'code', label: 'Code', h2: ['Use spacing in code'] },
      ]}
    >
      <p>
        Use these values for padding, gaps and margins instead of typing pixel numbers. A fixed
        scale keeps layouts on the same rhythm, and spacing is how you show which things belong
        together.
      </p>
      <Why>
        Most values are multiples of 4, which keeps edges lining up. The in-between steps (6, 10, 14
        and 18) are for the inside of compact controls, where 4 is too coarse. Above 24 the steps
        grow faster, so a bigger gap always looks clearly bigger.
      </Why>

      <H2>How the scale works</H2>
      <p>
        There are 22 tokens, named for their size in pixels, so <code>space-16</code> is 16px. Small
        steps are close together, because compact controls need fine control. Large steps spread
        out, because a bigger gap needs to look clearly bigger.
      </p>
      <div className="dx-sp__strip" aria-hidden="true">
        {STRIP.map((n) => (
          <div key={n}>
            <i style={{ width: n, height: n }} />
            <span>{n}</span>
          </div>
        ))}
      </div>
      <H2>Naming and units</H2>
      <p>
        Tokens are named <code>space-[pixels]</code>, so the name tells you the value. They are
        written in pixels and never change with the size of the screen. Zero has a token too,{' '}
        <code>space-0</code>, for resetting a gap.
      </p>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Closer means related</b>
          <span>
            Things that belong together sit close. Things that don’t sit further apart. Space does
            this job before any line or box is needed.
          </span>
        </li>
        <li>
          <b>One rhythm</b>
          <span>
            Use the same space between things of the same kind. A steady rhythm lets the eye move
            down a page without stopping.
          </span>
        </li>
        <li>
          <b>The scale, nothing else</b>
          <span>
            Pick a token, never a number. If no token looks right, the layout needs a different
            token, not a new value.
          </span>
        </li>
      </ul>

      {SPACE_BANDS.flatMap((b) => [
        <H2 key={`${b.id}-h`}>{b.id}</H2>,
        <p key={`${b.id}-p`}>
          <span className="dx-sp__range">{b.range}</span> {b.use}
        </p>,
        <ul key={`${b.id}-l`} className="dx-space">
          {s
            .filter((t) => b.test(px(t)))
            .map((t) => (
              <li key={t.name}>
                <code>{t.name.replace('--px-', '')}</code>
                <span>{t.resolved}</span>
                <i style={{ width: `min(${t.resolved}, 100%)` }} />
              </li>
            ))}
        </ul>,
        <div key={`${b.id}-s`}>{sceneFor[b.id]}</div>,
      ])}

      <H2>Group by closeness</H2>
      <p>
        Put the smallest space inside a group and a larger space between groups. Anyone looking at
        the form below can tell where one group ends without a single line.
      </p>
      <GroupScene />

      <H2>Inside and between</H2>
      <p>
        The space between two blocks should be larger than the padding inside them. If it is
        smaller, the blocks run together and look like one.
      </p>
      <InsideScene />

      <H2>Keep a rhythm</H2>
      <p>
        Use one space between items of the same kind. A repeating gap makes a list easy to scan, and
        changes in the gap show that something different is starting.
      </p>
      <RhythmScene />

      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Keep a field’s label close to its field and further from the one above.',
          children: (
            <div className="dx-sp__mini">
              <i className="dx-sp__lab" />
              <i className="dx-sp__inp" />
              <i className="dx-sp__sp" style={{ height: 24 }} />
              <i className="dx-sp__lab" />
              <i className="dx-sp__inp" />
            </div>
          ),
        }}
        dont={{
          title: 'Leave the label floating halfway between two fields.',
          children: (
            <div className="dx-sp__mini">
              <i className="dx-sp__lab" />
              <i className="dx-sp__inp" />
              <i className="dx-sp__sp" style={{ height: 12 }} />
              <i className="dx-sp__lab" />
              <i className="dx-sp__sp" style={{ height: 12 }} />
              <i className="dx-sp__inp" />
            </div>
          ),
        }}
      />
      <DoDont
        doIt={{
          title: 'Use the same space between items of the same kind.',
          children: (
            <div className="dx-sp__mini">
              {[0, 1, 2].map((i) => (
                <span key={i}>
                  <i className="dx-sp__inp" />
                  {i < 2 && <i className="dx-sp__sp" style={{ height: 16 }} />}
                </span>
              ))}
            </div>
          ),
        }}
        dont={{
          title: 'Mix gaps of 10, 16 and 22 pixels in one list.',
          children: (
            <div className="dx-sp__mini">
              <i className="dx-sp__inp" />
              <i className="dx-sp__sp" style={{ height: 10 }} />
              <i className="dx-sp__inp" />
              <i className="dx-sp__sp" style={{ height: 22 }} />
              <i className="dx-sp__inp" />
            </div>
          ),
        }}
      />

      <H2>Target size</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Size</b>
          <span>
            Buttons and other things people click or tap should be at least 24 by 24 pixels. The
            Pixxels buttons are 32, 40 and 48px high, so they all pass.
          </span>
        </li>
        <li>
          <b>Small icons</b>
          <span>
            A 20px icon can sit inside a larger click area. Add padding so the area reaches 24px or
            more.
          </span>
        </li>
      </ul>
      <H2>Space between targets</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Neighbours</b>
          <span>
            Leave at least 8px between controls that sit side by side, so the wrong one is hard to
            hit.
          </span>
        </li>
      </ul>
      <H2>Zoom and text spacing</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Let boxes grow</b>
          <span>
            Use a minimum height, not a fixed one, so text that wraps or grows doesn’t get cut off.
          </span>
        </li>
        <li>
          <b>Stay inside the scale</b>
          <span>
            People can zoom the page or widen the space between letters and lines. Padding from the
            scale gives text room when this happens.
          </span>
        </li>
      </ul>

      <H2>Use spacing in code</H2>
      <p>
        Each token is a CSS variable. Use them for padding, gap and margin, and avoid typing a pixel
        value.
      </p>
      <CodeBlock
        lang="css"
        code={`.stack {
  display: grid;
  gap: var(--px-space-16);
  padding: var(--px-space-24);
}`}
      />
      <p>The same variables work in React, with the tokens file loaded once for the whole app.</p>
      <CodeBlock
        lang="tsx"
        code={`import '@pixxels/tokens/tokens.css';

export function Card() {
  return (
    <section style={{ padding: 'var(--px-space-16)', display: 'grid', gap: 'var(--px-space-8)' }}>
      <h3>Team workspace</h3>
      <p>Share files and plans with everyone on your team.</p>
    </section>
  );
}`}
      />
    </PageFrame>
  );
}

const RADIUS_BANDS = [
  {
    id: 'Small',
    names: ['none', '2xs', 'xs'],
    text: (
      <>
        Controls and small parts. <code>xs</code> (4px) is the default corner for buttons, fields,
        alerts and toasts, so reach for it first. <code>2xs</code> is for very small parts, such as
        the box of a checkbox. <code>none</code> is a square corner, for a shape that meets the edge
        of its container.
      </>
    ),
  },
  {
    id: 'Medium',
    names: ['sm', 'md', 'lg'],
    text: (
      <>
        Badges, tooltips and containers. <code>sm</code> (8px) suits small pieces that float or sit
        in a line, such as a badge or a tooltip. <code>lg</code> (16px) suits a container that holds
        other things, such as a card or a table. <code>md</code> sits between them and is used for
        small counters.
      </>
    ),
  },
  {
    id: 'Large',
    names: ['xl', '2xl', '3xl', '4xl', '5xl'],
    text: (
      <>
        Large surfaces. No published component uses 20px or more yet. These steps are for big shapes
        of your own, such as a panel, a sheet or a banner, where a small corner would look too
        tight. Keep them for big shapes, because on a small one they turn into a pill.
      </>
    ),
  },
  {
    id: 'Full',
    names: ['full'],
    text: (
      <>
        A pill or a circle. <code>full</code> is 1000px, so the corners are always as round as the
        shape allows. Avatars, radio buttons, toggles, chips and badges use it.
      </>
    ),
  },
];

export function Radius() {
  const r = byPrefix('--px-radius-');
  const STRIP = ['none', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'];
  const sceneFor: Record<string, React.ReactNode> = {
    Small: <RadiusSmall />,
    Medium: <RadiusMedium />,
    Large: <RadiusLarge />,
    Full: <RadiusFull />,
  };
  return (
    <PageFrame
      group="Foundations"
      title="Radius"
      desc="Corner radius values, and how to choose one."
      scene="radius"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['How the scale works', 'Naming and units', 'Principles'],
        },
        { id: 'scale', label: 'Scale', h2: RADIUS_BANDS.map((b) => b.id) },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['Match the corner to the size', 'Nested corners', 'Keep corners consistent', TDD],
        },
        {
          id: 'accessibility',
          label: 'Accessibility',
          h2: ['Focus ring and corners', 'Corners and content'],
        },
        { id: 'code', label: 'Code', h2: ['Use radius in code'] },
      ]}
    >
      <p>
        Use these values for the corners of buttons, fields, cards and panels instead of typing
        pixel numbers. Corners give a product its shape, so using the same few steps everywhere
        keeps it looking like one product.
      </p>
      <Why>
        A corner should look in proportion to the thing it rounds, so small controls get small radii
        and cards get larger ones. When one rounded shape sits inside another, give the inner one a
        smaller radius. The gap between the two curves then looks even.
      </Why>

      <H2>How the scale works</H2>
      <p>
        There are 12 tokens, from <code>none</code> (a square corner) to <code>full</code> (a pill
        or a circle). Most of the work is done by the first few. The steps start close together,
        2px, 4px and 8px, because small controls need fine control. They spread out after that,
        because a larger shape needs a clearly larger corner.
      </p>
      <div className="dx-rd__strip" aria-hidden="true">
        {STRIP.map((n) => (
          <div key={n}>
            <i style={{ borderRadius: `var(--px-radius-${n})` }} />
            <span>{n}</span>
          </div>
        ))}
      </div>
      <H2>Naming and units</H2>
      <p>
        Tokens are named <code>radius-[size]</code>, from <code>2xs</code> up to <code>5xl</code>.
        Values are in pixels and never change with the size of the screen. <code>full</code> is
        1000px rather than 50%, so it stays round on a wide pill and on a small circle.
      </p>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>In proportion</b>
          <span>
            A corner should suit the size of the shape. A small corner on a large card looks hard,
            and a large corner on a small button looks like a pill.
          </span>
        </li>
        <li>
          <b>One family of corners</b>
          <span>
            Use only a few steps across a product. Buttons, fields and alerts share one corner so
            they look like they belong together.
          </span>
        </li>
        <li>
          <b>Inside is smaller</b>
          <span>
            A shape inside another shape takes a smaller corner than the one around it. The gap
            between the curves then stays even.
          </span>
        </li>
      </ul>

      {RADIUS_BANDS.flatMap((b) => [
        <H2 key={b.id}>{b.id}</H2>,
        <p key={b.id + 'p'}>{b.text}</p>,
        <ul className="dx-rad" key={b.id + 'u'}>
          {r
            .filter((t) => b.names.includes(t.name.replace('--px-radius-', '')))
            .map((t) => (
              <li key={t.name}>
                <i style={{ borderRadius: `var(${t.name})` }} />
                <code>{t.name.replace('--px-radius-', '')}</code>
                <span>{t.resolved}</span>
              </li>
            ))}
        </ul>,
        <div key={b.id + 's'}>{sceneFor[b.id]}</div>,
      ])}

      <H2>Match the corner to the size</H2>
      <p>
        Start from the size of the shape. A control about 40px tall takes <code>xs</code>. A card
        takes <code>lg</code>. A large panel takes <code>2xl</code>. If a corner looks wrong, it is
        usually one step too big or too small for the shape.
      </p>
      <RadiusMatch />
      <H2>Nested corners</H2>
      <p>
        When a shape sits inside another with padding between them, take the padding away from the
        outer radius to get the inner one: <code>outer radius − padding = inner radius</code>. A
        16px card with 8px of padding holds an image with an 8px corner. The two curves then run
        side by side with an even gap.
      </p>
      <RadiusNested />
      <p>
        If the sum gives a number that is not a token, use the nearest step. If the padding is as
        large as the radius or larger, the inner shape can be square.
      </p>
      <H2>Keep corners consistent</H2>
      <p>
        Things that do the same job get the same corner. All buttons in a row share one, and so do
        all fields in a form. Change the corner to mean something, such as a pill for a tag and a
        small corner for a control, and never just for variety.
      </p>
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Give the inner shape a smaller corner than the shape around it.',
          children: <NestedPair good />,
        }}
        dont={{
          title: 'Use the same corner inside and outside. The gap looks pinched at the corners.',
          children: <NestedPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Use one corner for the buttons in a group.',
          children: <ButtonPair good />,
        }}
        dont={{
          title: 'Mix square, rounded and pill corners in one row.',
          children: <ButtonPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Use lg for a card that holds text.',
          children: <CornerPair good />,
        }}
        dont={{
          title: 'Use full on a card. The curve cuts into the text.',
          children: <CornerPair good={false} />,
        }}
      />

      <H2>Focus ring and corners</H2>
      <p>
        The focus ring is a 4px halo drawn around the edge of the element. It follows the corner of
        the element it surrounds, so a 4px button gets a ring with an 8px outer corner and a pill
        gets a ring that is also fully round. You don’t set a separate radius for the ring. Just set
        the radius on the element.
      </p>
      <RadiusFocus />
      <Note>
        If you build a custom control, put the radius on the same element that receives focus. The
        halo then matches the corner.
      </Note>
      <H2>Corners and content</H2>
      <p>
        A large corner takes space from the box. Text and icons near the edge can touch the curve or
        look cut off. Add padding that grows with the radius, and keep text away from the corners.
        As a rule of thumb, on a card with a 16px corner use at least 16px of padding.
      </p>

      <H2>Use radius in code</H2>
      <CodeBlock lang="css" code={`.card { border-radius: var(--px-radius-lg); }`} />
      <p>Nested corners can be worked out in CSS, so the inner shape follows the outer one:</p>
      <CodeBlock
        lang="css"
        code={`.card {
  --pad: var(--px-space-8);
  padding: var(--pad);
  border-radius: var(--px-radius-lg);
}

.card img {
  border-radius: calc(var(--px-radius-lg) - var(--pad));
}`}
      />
      <p>In React, use the token in a style prop, or let the components set their own corners:</p>
      <CodeBlock
        lang="tsx"
        code={`<div style={{ borderRadius: 'var(--px-radius-lg)' }}>
  <Button>Save</Button>
</div>`}
      />
      <p>All tokens:</p>
      <CodeBlock lang="css" code={r.map((t) => `${t.name}: ${t.resolved};`).join('\n')} />
    </PageFrame>
  );
}

const ELEVATION_BANDS = [
  {
    id: 'Subtle',
    names: ['down-xs', 'down-sm'],
    text: (
      <>
        A slight lift. <code>down-xs</code> and <code>down-sm</code> are single, tight shadows for a
        card that sits just above the page. No published component rests on them yet. Use them when
        a border would be too hard, and keep them for a few things, not every card.
      </>
    ),
  },
  {
    id: 'Medium',
    names: ['down-md', 'down-lg'],
    text: (
      <>
        Things that respond or float. <code>down-md</code> is the shadow a button or chip gets on
        hover, and the one dropdown lists and menus use. <code>down-lg</code> is for a toast, which
        floats clearly above the page.
      </>
    ),
  },
  {
    id: 'Strong',
    names: ['down-xl', 'down-2xl', 'down-3xl'],
    text: (
      <>
        The highest layers. <code>down-3xl</code> is the drawer panel, which sits over the whole
        page and a dimmed backdrop. <code>down-xl</code> and <code>down-2xl</code> are for large
        floating surfaces of your own, such as a dialog. Their soft, wide shadow needs room to
        spread.
      </>
    ),
  },
];

export function Elevation() {
  const sh = byPrefix('--px-shadow-');
  const sceneFor: Record<string, React.ReactNode> = {
    Subtle: <ElevationLow />,
    Medium: <ElevationMedium />,
    Strong: <ElevationHigh />,
  };
  const STEPS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
  return (
    <PageFrame
      group="Foundations"
      title="Elevation"
      desc="Shadows and layers, and how to choose a level."
      scene="elevation"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['How elevation works', 'Shadow and colour', 'Principles'],
        },
        { id: 'scale', label: 'Scale', h2: ['Down', 'Up'] },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['Match the level to the job', 'Change with interaction', 'Separate surfaces', TDD],
        },
        {
          id: 'accessibility',
          label: 'Accessibility',
          h2: ['Edges and contrast', 'Shadow is not the only cue'],
        },
        {
          id: 'code',
          label: 'Code',
          h2: ['Use elevation in code', 'Surfaces and scrim', 'Stacking order'],
        },
      ]}
    >
      <p>
        Elevation adds depth and hierarchy to the interface by using shadows. It helps distinguish
        elements from the background, show interactivity, and guide people’s attention. Levels range
        from subtle shadows for small components to stronger shadows for surfaces that need
        prominence.
      </p>
      <Why>
        Shadows tell people which layer sits on which, so each step is stronger than the one before.
        Most steps use two layers, a tight one for the edge and a soft one for the glow, which looks
        more natural than a single blur. They are black at low opacity, so they work on any surface
        colour.
      </Why>

      <H2>How elevation works</H2>
      <p>
        There are 14 shadow tokens: seven steps from <code>xs</code> to <code>3xl</code>, each in a{' '}
        <code>down</code> and an <code>up</code> direction. The higher the step, the further the
        surface seems to float, so the shadow gets larger and softer. Down shadows are for most
        things. Up shadows are for surfaces attached to the bottom edge.
      </p>
      <div className="dx-el__matrix" role="img" aria-label="The 14 shadow steps, up and down">
        {['up', 'down'].flatMap((d) => [
          <b key={d}>{cap(d)}</b>,
          ...STEPS.map((n) => (
            <div key={d + n}>
              <i style={{ boxShadow: `var(--px-shadow-${d}-${n})` }}>{n.toUpperCase()}</i>
            </div>
          )),
        ])}
      </div>
      <H2>Shadow and colour</H2>
      <p>
        A shadow is one way to show a layer. A border or a change of surface colour does the same
        job more quietly. The surface-container colours, from <code>lowest</code> to{' '}
        <code>highest</code>, set one surface apart from another, and <code>color-scrim</code> dims
        everything behind a drawer or a dialog. Reach for these first on flat areas, and keep
        shadows for things that float.
      </p>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Few levels</b>
          <span>
            The fewer shadows a screen has, the more each one says. Use a shadow when something
            floats or responds, not to decorate.
          </span>
        </li>
        <li>
          <b>Higher means stronger</b>
          <span>
            A menu sits above a card, and a drawer sits above a menu. The shadow gets larger and
            softer as the layer rises, so people read the order at a glance.
          </span>
        </li>
        <li>
          <b>Stay with the defaults</b>
          <span>
            Components arrive with the right shadow for their job. Don’t change it. Pick a level
            only for surfaces you build yourself.
          </span>
        </li>
      </ul>

      <H2>Down</H2>
      <p>
        Down shadows fall below a surface, so it looks as if it rises from the page. Most things use
        them. There are seven steps, <code>xs</code> to <code>3xl</code>. The higher the step, the
        larger and softer the shadow.
      </p>
      {ELEVATION_BANDS.flatMap((b) => [
        <H3 key={b.id}>{b.id}</H3>,
        <p key={b.id + 'p'}>{b.text}</p>,
        <ul className="dx-sh" key={b.id + 'u'}>
          {sh
            .filter((t) => b.names.includes(t.name.replace('--px-shadow-', '')))
            .map((t) => (
              <li key={t.name}>
                <div style={{ boxShadow: `var(${t.name})` }} />
                <code>{t.name.replace('--px-shadow-', '')}</code>
              </li>
            ))}
        </ul>,
        <div key={b.id + 's'}>{sceneFor[b.id]}</div>,
      ])}
      <H2>Up</H2>
      <p>
        Up shadows fall above a surface. Use them when a surface is attached to the bottom edge,
        such as an action bar, so the shadow falls on the content above it. The seven steps match
        the down shadows, so pick a step the same way.
      </p>
      <ul className="dx-sh">
        {sh
          .filter((t) => t.name.startsWith('--px-shadow-up-'))
          .map((t) => (
            <li key={t.name}>
              <div style={{ boxShadow: `var(${t.name})` }} />
              <code>{t.name.replace('--px-shadow-', '')}</code>
            </li>
          ))}
      </ul>
      <ElevationUp />

      <H2>Match the level to the job</H2>
      <p>
        Ask what the surface does. A card that holds content is part of the page, so a border is
        enough. A menu that opens above it floats, so it takes <code>down-md</code>. A drawer or a
        dialog that covers the page takes the highest level. A surface should never be higher than
        the thing it sits on.
      </p>
      <ElevationLayers />
      <H2>Change with interaction</H2>
      <p>
        A shadow can show that something responds. Buttons and chips add <code>down-md</code> when
        the pointer is over them and lose it again when pressed. Every similar element behaves the
        same way. Don’t add a hover shadow to something people can’t act on.
      </p>
      <ElevationHover />
      <H2>Separate surfaces</H2>
      <p>
        You have three ways to set one surface apart from another: a border, a surface colour, or a
        shadow. Use the quietest that works. A border or colour is enough for content that sits on
        the page. Keep the shadow for what floats.
      </p>
      <ElevationSeparate />
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Group cards on the page with a border and space between them.',
          children: <GroupPair good />,
        }}
        dont={{
          title: 'Give every card a strong shadow. Nothing then stands out.',
          children: <GroupPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Give a small menu a medium shadow.',
          children: <MenuPair good />,
        }}
        dont={{
          title:
            'Use the highest shadow on a small menu. It looks heavier than the thing it holds.',
          children: <MenuPair good={false} />,
        }}
      />

      <H2>Edges and contrast</H2>
      <p>
        A floating surface needs an edge people can see. Shadows are soft and low in opacity, so on
        a light page a small shadow alone can be hard to see. Where the edge matters, as with a
        field, a button or a card that holds a form, add a border or a fill as well. WCAG 2.2 asks
        for a contrast ratio of at least 3 to 1 between the edge of a control and what is beside it.
      </p>
      <DoDont
        doIt={{
          title: 'Add a border to a floating card on a light page.',
          children: <EdgePair good />,
        }}
        dont={{
          title: 'Rely on a faint shadow for the edge. On some screens it disappears.',
          children: <EdgePair good={false} />,
        }}
      />
      <H2>Shadow is not the only cue</H2>
      <p>
        Never use a shadow as the only sign of something that matters. A shadow won’t reach people
        who use high contrast settings, and it doesn’t come through to a screen reader. If a surface
        is a dialog, mark it as one in code, and if a button responds on hover, give it a visible
        focus ring too.
      </p>

      <H2>Use elevation in code</H2>
      <CodeBlock lang="css" code={`.menu { box-shadow: var(--px-shadow-down-md); }`} />
      <p>A hover shadow, the same way the Button does it:</p>
      <CodeBlock
        lang="css"
        code={`.tile { transition: box-shadow 0.15s; }
.tile:hover { box-shadow: var(--px-shadow-down-md); }`}
      />
      <p>All shadow tokens:</p>
      <CodeBlock lang="css" code={sh.map((t) => `${t.name}`).join('\n')} />
      <H2>Surfaces and scrim</H2>
      <p>Show a layer with colour instead of a shadow, and dim the page behind a drawer:</p>
      <CodeBlock
        lang="css"
        code={`.panel { background: var(--px-color-surface-container-high); }

.backdrop { background: var(--px-color-scrim); }`}
      />
      <H2>Stacking order</H2>
      <p>
        Shadows show how high a layer looks. <code>z-index</code> decides what is in front. The
        components set their own values, from lowest to highest:
      </p>
      <CodeBlock
        lang="css"
        code={`/*   1  Table header, which stays in view while the table scrolls */
/*  20  Dropdown, date picker and search menus */
/* 1000 Drawer backdrop and tooltip */
/* 1001 Drawer panel */
/* 1100 Toast */`}
      />
      <p>
        If you build an overlay of your own, place it between these values so it doesn’t cover a
        toast or end up behind a drawer.
      </p>
    </PageFrame>
  );
}

export function Icons() {
  return (
    <PageFrame
      group="Foundations"
      title="Icons"
      desc="Phosphor icons in Pixxels sizes and two weights."
      scene="icons"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['How icons work', 'Source and naming', 'Principles'],
        },
        {
          id: 'library',
          label: 'Library',
          h2: ['Icons used here', 'Icons made in Figma', 'Figma names and code names'],
        },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['Sizes', 'Weights', 'Colour', 'Icon and text', TDD],
        },
        {
          id: 'accessibility',
          label: 'Accessibility',
          h2: ['Name the icons that stand alone', 'Size of the target', 'Do not rely on the icon'],
        },
        { id: 'code', label: 'Code', h2: ['Use an icon in code', 'Other ways to import'] },
      ]}
    >
      <p>
        Icons give a short word a picture: save, search, delete. Pixxels uses{' '}
        <a href="https://phosphoricons.com" target="_blank" rel="noreferrer">
          Phosphor Icons
        </a>{' '}
        in three sizes and two weights, so every icon in a product looks like it was drawn by one
        hand.
      </p>
      <Why>
        One family drawn in one style keeps icons from looking like they came from different places.
        The three sizes sit comfortably beside the common text sizes, and icons take the colour of
        the text next to them, so they follow your colour changes without extra work.
      </Why>

      <H2>How icons work</H2>
      <p>
        An icon is a vector shape, so it stays sharp at any size. It sits in a square box, 16, 20 or
        24px wide, and takes the colour of the text around it. There are two weights.{' '}
        <em>Regular</em> is an outline and is the default. <em>Fill</em> is solid and shows that
        something is active.
      </p>
      <p>
        Components already use icons in the right size, so most of the time you pick the icon and
        leave the rest to the component.
      </p>
      <H2>Source and naming</H2>
      <p>
        The full Phosphor library of more than 9,000 icons is available through{' '}
        <code>@pixxels/icons</code>. In code, icons are named in PascalCase, such as{' '}
        <code>MagnifyingGlass</code>. Phosphor writes the same names in lower case with dashes on
        its own site, such as <code>magnifying-glass</code>.
      </p>
      <p>
        A few icons exist only in the Pixxels Figma file, and a few Figma names differ from the code
        names. Both are listed in the Library tab.
      </p>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Use an icon for a reason</b>
          <span>
            An icon should make something quicker to find or understand. If it only decorates, leave
            it out.
          </span>
        </li>
        <li>
          <b>Pair it with a word</b>
          <span>
            Only a few icons are understood by everyone. Put a label next to the rest, and give an
            icon on its own a name for screen readers.
          </span>
        </li>
        <li>
          <b>Reuse the same icon</b>
          <span>
            Use one icon for one meaning across the whole product. If delete is a bin on one page,
            it is a bin everywhere.
          </span>
        </li>
        <li>
          <b>One weight at a time</b>
          <span>
            Keep icons in a group in the same weight. Use fill only to mark the one that is active.
          </span>
        </li>
      </ul>

      <H2>Icons used here</H2>
      <p>
        These are the icons used on this site. Search them, switch the weight and the size, and copy
        the name into your code. For any other icon, search the full set on the{' '}
        <a href="https://phosphoricons.com" target="_blank" rel="noreferrer">
          Phosphor website
        </a>
        .
      </p>
      <IconGrid />
      <H2>Icons made in Figma</H2>
      <p>
        These five icons are drawn in the Pixxels Figma file and are not in Phosphor. They come with{' '}
        <code>@pixxels/icons</code> and work in the same way as any other icon, in the same sizes.
        Figma draws them in one weight, so fill looks the same as regular.
      </p>
      <FigmaOnly />
      <H2>Figma names and code names</H2>
      <p>
        Some icons have a different name in Figma than in Phosphor. This table shows the icon the
        code uses for each Figma name. Names that match, such as <code>Calendar</code>, are not
        listed. The same map is exported as <code>figmaIconNames</code>.
      </p>
      <FigmaMap />

      <H2>Sizes</H2>
      <p>
        There are three sizes. Use 20px unless a component or a layout asks for something else. Go
        down to 16px only inside a small control, and up to 24px for larger buttons and for icons
        that stand alone. A size outside these three is for a one-off case, such as an empty state.
      </p>
      <IconSizes />
      <H2>Weights</H2>
      <p>
        Use regular everywhere by default. Switch to fill for the item that is on, selected or
        current, so the change in weight tells the user where they are. When the state ends, go back
        to regular.
      </p>
      <IconWeights />
      <H2>Colour</H2>
      <p>
        Do not set a colour on an icon. It takes the colour of the text next to it, so it changes
        with a state, a disabled button or a colour change. Use the status colours only when the
        words nearby say the same thing, such as a red icon beside an error message.
      </p>
      <IconColour />
      <H2>Icon and text</H2>
      <p>
        In a button, put the icon before the label for an action and after it for a direction or a
        menu. When there is no room for a label, use an icon button and give it a name.
      </p>
      <IconWithText />
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Put a label beside the icon so the meaning is clear.',
          children: <LabelPair good />,
        }}
        dont={{
          title: 'Leave icons alone and expect people to guess what they do.',
          children: <LabelPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Use fill only for the one item that is active.',
          children: <WeightPair good />,
        }}
        dont={{
          title: 'Mix fill and regular with no reason. It looks like several are selected.',
          children: <WeightPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Choose an icon that matches the action.',
          children: <MeaningPair good />,
        }}
        dont={{
          title: 'Use an icon with another meaning, even if it looks nice.',
          children: <MeaningPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Keep icons in the size the component sets.',
          children: <SizePair good />,
        }}
        dont={{
          title: 'Scale an icon up so it overpowers its label.',
          children: <SizePair good={false} />,
        }}
      />

      <H2>Name the icons that stand alone</H2>
      <p>
        A screen reader can only say what an icon is if you give it a name. An icon button needs
        one, so <code>IconButton</code> asks for a <code>label</code>. An icon that only repeats a
        word beside it should stay silent, which is the default.
      </p>
      <Note>
        Use <code>label</code> on <code>PxIcon</code> for a meaningful icon, such as a status. Leave
        it out for a decorative one, and the icon is hidden from screen readers.
      </Note>
      <H2>Size of the target</H2>
      <p>
        An icon is small, but the thing a person taps or clicks should not be. Put every icon that
        can be pressed inside a button of at least 32px, and make it 40px or more where you can. The
        icon buttons in Pixxels are 32, 40 and 48px for this reason. Leave space between
        neighbouring icon buttons so a finger can pick one.
      </p>
      <H2>Do not rely on the icon</H2>
      <p>
        Not everyone reads an icon the same way, and a meaning that is clear in one country can be
        unclear in another. Keep a visible label for anything important, and do not use colour as
        the only difference between two icons. Icons that point left or right, such as arrows and
        back, should flip in right-to-left languages.
      </p>

      <H2>Use an icon in code</H2>
      <p>
        Install <code>@pixxels/icons</code>, then wrap any icon in <code>PxIcon</code> to get the
        Pixxels sizes and weights. Components take the icon itself, so you pass the icon and not an
        element.
      </p>
      <CodeBlock
        code={`import { PxIcon, MagnifyingGlass, Plus } from '@pixxels/icons';
import { Button } from '@pixxels/react';

<PxIcon icon={MagnifyingGlass} size={20} label="Search" />

// Components take the icon and set the size for you
<Button leftIcon={Plus}>Add</Button>`}
      />
      <p>
        <code>PxIcon</code> takes <code>size</code> (16, 20 or 24, default 20), <code>weight</code>{' '}
        (<code>regular</code> or <code>fill</code>), <code>label</code> and <code>color</code>.
        Leave <code>label</code> empty for decorative icons.
      </p>
      <H2>Other ways to import</H2>
      <p>
        Every Phosphor icon is also exported from <code>@pixxels/icons</code>, so one import line is
        enough. The five Figma icons and the name map come from the same package.
      </p>
      <CodeBlock
        code={`import { Activity, figmaIconNames } from '@pixxels/icons';

// The icon the code uses for a Figma name
const Icon = figmaIconNames.Close; // X`}
      />
      <Note>
        Request an icon that is missing by writing to roghith002@gmail.com, or find it in the full
        Phosphor set first. It is usually already there.
      </Note>
    </PageFrame>
  );
}

export function Theming() {
  return (
    <PageFrame
      group="Foundations"
      title="Colour playground"
      desc="Re-colour the system with your brand, or add extra colours, with a few CSS variables."
      scene="theming"
      tabs={[
        { id: 'try', label: 'Playground', h2: ['Playground'] },
        {
          id: 'customise',
          label: 'Customise',
          h2: ['Re-colour with your brand', 'Add a second or third colour', 'Status colours'],
        },
        { id: 'figma', label: 'In Figma', h2: ['In Figma'] },
      ]}
    >
      <p>
        Components read colour roles such as <code>primary</code>, not fixed shades. To change how a
        component looks, change what the role points at. You do not edit any component.
      </p>
      <Why>
        Plain CSS variables work in any framework, can be limited to one part of a page, and change
        while the page is open, with no rebuild. That is what the playground below uses, and it is
        why two colours can live side by side, such as an admin area and a customer area, without a
        second stylesheet.
      </Why>
      <H2>Playground</H2>
      <p>
        Set your colours and watch the preview update. Look at the example screens, every colour
        role, or the full scales. Only the preview changes, and nothing is saved. The CSS for your
        colours appears below the preview.
      </p>
      <ColourPlayground />
      <H2>Re-colour with your brand</H2>
      <p>
        Set the four primary roles once, at the top of your app. Pick a text colour for{' '}
        <code>on-primary</code> that stays readable on your colour (aim for a contrast ratio of at
        least 4.5 to 1).
      </p>
      <CodeBlock
        lang="css"
        code={`:root {
  --px-color-primary: #0f766e;
  --px-color-on-primary: #ffffff;
  --px-color-primary-container: #ccfbf1;
  --px-color-on-primary-container: #134e4a;
}`}
      />
      <H2>Add a second or third colour</H2>
      <p>
        Pixxels ships with one brand colour. To use another colour in one area, put it on a wrapper.
        Everything inside the wrapper uses the new colour, so a “secondary” area is just a section
        with its own roles.
      </p>
      <CodeBlock
        lang="css"
        code={`.theme-secondary {
  --px-color-primary: #1d4ed8;
  --px-color-on-primary: #ffffff;
  --px-color-primary-container: #dbeafe;
  --px-color-on-primary-container: #1e3a8a;
}`}
      />
      <CodeBlock
        code={`<section className="theme-secondary">
  <Button variant="filled">Uses the second colour</Button>
</section>`}
      />
      <H2>Status colours</H2>
      <p>
        Success, warning, error and info have roles of the same shape (for example{' '}
        <code>--px-color-error</code> and <code>--px-color-on-error</code>), so you can change them
        the same way. People usually expect red for errors, so change these with care.
      </p>
      <H2>In Figma</H2>
      <p>
        Duplicate the colour variable collection and change the values. Components that use the
        variables will follow.
      </p>
    </PageFrame>
  );
}
