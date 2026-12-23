import type { ComponentType } from 'react';
import { Design, Develop, AiReady } from './getstarted';
import { ComponentsIndex, DocsHome } from './home';
import Gallery from '../Gallery';
import { Colour } from './colour';
import {
  FoundationsHome,
  Elevation,
  Icons,
  Radius,
  Spacing,
  Theming,
  Typography,
} from './foundations';
import { Tokens } from './tokens';
import { About, Contact, Contributing, ReleasePhases, WhatsNew, WhyPixxels } from './resources';
import { AccessibilityGuide, Content, LayoutGrid, Principles, States } from './guidelines';
import * as CI from './cm-inputs';
import * as CN from './cm-nav';
import * as CO from './cm-overlay';
import * as CX from './cm-more';
import { AlertPage, ButtonPage, CheckboxPage, TextFieldPage, TogglePage } from './components';

/** Maps each docs address to its page. The sidebar and search come from lib/docs.ts. */
export const PAGES: Record<string, ComponentType> = {
  'get-started': DocsHome,
  'get-started/design': Design,
  'get-started/develop': Develop,
  'get-started/ai-ready': AiReady,
  'get-started/about': About,
  'resources/why-pixxels': WhyPixxels,
  'resources/release-phases': ReleasePhases,
  'resources/whats-new': WhatsNew,
  'resources/contributing': Contributing,
  'resources/contact': Contact,
  foundations: FoundationsHome,
  'foundations/colour': Colour,
  'foundations/typography': Typography,
  'foundations/spacing': Spacing,
  'foundations/radius': Radius,
  'foundations/elevation': Elevation,
  'foundations/icons': Icons,
  'foundations/theming': Theming,
  'guidelines/principles': Principles,
  'guidelines/accessibility': AccessibilityGuide,
  'guidelines/content': Content,
  'foundations/layout': LayoutGrid,
  'guidelines/states': States,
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
  'components/chip': CI.ChipPage,
  'components/badge': CI.BadgePage,
  'components/avatar': CI.AvatarPage,
  'components/text-area': CI.TextAreaPage,
  'components/chip-input': CI.ChipInputPage,
  'components/search-field': CI.SearchFieldPage,
  'components/number-stepper': CI.StepperPage,
  'components/select': CI.SelectPage,
  'components/nested-select': CX.NestedSelectPage,
  'components/country-select': CX.CountrySelectPage,
  'components/phone-input': CX.PhoneInputPage,
  'components/chip-dropdown': CX.ChipDropdownPage,
  'components/checkbox-dropdown': CX.CheckboxDropdownPage,
  'components/table-toolbar': CX.TableToolbarPage,
  'components/column-visibility': CX.ColumnVisibilityPage,
  'components/overlay': CX.OverlayPage,
  'components/slot': CX.SlotPage,
  'components/multi-select': CI.MultiSelectPage,
  'components/radio': CI.RadioPage,
  'components/button-dropdown': CI.ButtonDropdownPage,
  'components/date-picker': CN.DatePickerPage,
  'components/file-upload': CN.FileUploadPage,
  'components/tabs': CN.TabsPage,
  'components/breadcrumbs': CN.BreadcrumbsPage,
  'components/sidebar': CN.SidebarPage,
  'components/pagination': CN.PaginationPage,
  'components/advanced-search': CN.AdvancedSearchPage,
  'components/table': CN.TablePage,
  'components/carousel-banner': CO.CarouselPage,
  'components/toast': CO.ToastPage,
  'components/tooltip': CO.TooltipPage,
  'components/drawer': CO.DrawerPage,
};
