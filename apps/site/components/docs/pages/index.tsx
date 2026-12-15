import type { ComponentType } from 'react';
import { Design, Develop } from './getstarted';
import { ComponentsIndex, DocsHome } from './home';
import Gallery from '../Gallery';
import {
  Colour,
  FoundationsHome,
  Elevation,
  Icons,
  Radius,
  Spacing,
  Theming,
  Typography,
} from './foundations';
import { Tokens } from './tokens';
import { AlertPage, ButtonPage, CheckboxPage, TextFieldPage, TogglePage } from './components';

/** Maps each docs address to its page. The sidebar and search come from lib/docs.ts. */
export const PAGES: Record<string, ComponentType> = {
  'get-started': DocsHome,
  'get-started/design': Design,
  'get-started/develop': Develop,
  foundations: FoundationsHome,
  'foundations/colour': Colour,
  'foundations/typography': Typography,
  'foundations/spacing': Spacing,
  'foundations/radius': Radius,
  'foundations/elevation': Elevation,
  'foundations/icons': Icons,
  'foundations/theming': Theming,
  tokens: Tokens,
  components: () => (
    <ComponentsIndex>
      <Gallery />
    </ComponentsIndex>
  ),
  'components/button': ButtonPage,
  'components/text-field': TextFieldPage,
  'components/checkbox': CheckboxPage,
  'components/toggle': TogglePage,
  'components/alert': AlertPage,
};
