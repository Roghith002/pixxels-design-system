# Pixxels Design System

> How Pixxels looks and behaves, in one file. Written for designers, developers and AI coding tools.
> Generated from the source by `apps/site/scripts/gen-design.mjs`. Do not edit by hand: change the tokens, the docs or the script, then rebuild.

Pixxels is a design system with a Figma library and matching code. The tokens, components and icons are the same in both, so designers and developers build from one source.

|               |                                                                       |
| ------------- | --------------------------------------------------------------------- |
| Version       | 0.4.0                                                                 |
| Documentation | https://roghith002.github.io/pixxels-design-system/docs/              |
| Figma library | https://www.figma.com/community/file/1719365473250509645              |
| Source code   | https://github.com/Roghith002/pixxels-design-system                   |
| Packages      | `@pixxels/react`, `@pixxels/tokens`, `@pixxels/icons`, `@pixxels/web` |
| Licence       | Source-available, not open source. See [LICENSE](LICENSE).            |

## Principles

When two options both look fine, these six ideas help pick one. Each comes with a question to ask.

| Principle            | In short                                                                       | Ask yourself                                                                    |
| -------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Calm first           | Neutral surfaces, thin lines and one strong colour, so content stands out.     | Is there one thing on this screen that should stand out, and does it?           |
| One source of truth  | Every colour, size and space is a token. Figma and code read the same values.  | Is every colour, size and space a token, and not a number I typed?              |
| Simple before clever | A component does one job with few options.                                     | Can I take an option away and still get the job done?                           |
| Clear states         | Hover, focus, disabled and error always look different from the normal state.  | Could someone tell the state without reading the label?                         |
| Usable by everyone   | Keyboard, screen readers and low vision are part of the design from the start. | Can I do this with the keyboard alone, and does a screen reader say what it is? |
| Built to be changed  | Teams can add their own colours and keep the same structure.                   | If a team changes the colours, does this still work?                            |

When two principles disagree, keep what people need to act on, and quiet everything else.

## Rules for building with Pixxels

These apply to people and to AI tools alike.

- Import components from `@pixxels/react`. Do not rebuild a component that exists.
- Use the `--px-*` CSS variables for colour, spacing, radius, type and shadow. Do not hard-code hex values or pixel sizes.
- Use colour roles (for example `--px-color-primary`, `--px-color-on-surface`), not raw ramp shades such as `--px-color-primary-500`.
- There is no secondary or tertiary colour in the system.
- Icons come from `@pixxels/icons`.
- Use sentence case for titles, buttons and labels, and start a button label with a verb that says what happens.
- Never use colour alone to say something. Add a word or an icon.
- Every interactive element must be reachable and usable with the keyboard, with a visible focus ring.

Install and set up:

```bash
npm install @pixxels/react @pixxels/tokens
```

```js
import '@pixxels/react/styles.css';
```

## Colour

Colour has two layers. **Ramps** are the raw shades. **Roles** give a shade a job. Components read roles, never raw shades, so changing a role re-colours everything that uses it. Each fill role has an `on-` role for the text and icons that sit on it. Always use the two together.

Ramps: `primary`, `success`, `warning`, `error`, `info`, `neutral`. Shades run 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 (`neutral` also has 150). There are also `black` and `white` alpha ramps (for example `--px-color-black-a10`). Ramp tokens follow the pattern `--px-color-<ramp>-<shade>`.

The brand colour is `primary`. There is no secondary or tertiary colour. Status colours are `success`, `warning`, `error` and `info`, each with a solid role, a container role and an `on-` role for each.

| Role token                             | Value                   | Use                                                    |
| -------------------------------------- | ----------------------- | ------------------------------------------------------ |
| `--px-color-primary`                   | `#7a3eed`               | Main buttons, links, selected items and focus          |
| `--px-color-on-primary`                | `#ffffff`               | Text and icons on a primary fill                       |
| `--px-color-primary-container`         | `#f2ecfd`               | Soft fills such as chips, tonal buttons and highlights |
| `--px-color-on-primary-container`      | `#572ca8`               | Text and icons on a primary container                  |
| `--px-color-success`                   | `#15803d`               | Confirmed steps, success messages and positive badges  |
| `--px-color-on-success`                | `#ffffff`               | Text and icons on a success fill                       |
| `--px-color-success-container`         | `#e8f2ec`               | Soft fill for success messages                         |
| `--px-color-on-success-container`      | `#0f5b2b`               | Text and icons on a success container                  |
| `--px-color-warning`                   | `#f59e0b`               | Cautions and things that need a second look            |
| `--px-color-on-warning`                | `#121212`               | Text and icons on a warning fill                       |
| `--px-color-warning-container`         | `#fef5e7`               | Soft fill for warning messages                         |
| `--px-color-on-warning-container`      | `#875706`               | Text and icons on a warning container                  |
| `--px-color-error`                     | `#dc2626`               | Failed fields, error messages and delete actions       |
| `--px-color-on-error`                  | `#ffffff`               | Text and icons on a error fill                         |
| `--px-color-error-container`           | `#fce9e9`               | Soft fill for error messages                           |
| `--px-color-on-error-container`        | `#9d1b1b`               | Text and icons on a error container                    |
| `--px-color-info`                      | `#2563eb`               | Helpful notes, tips and neutral information            |
| `--px-color-on-info`                   | `#ffffff`               | Text and icons on a info fill                          |
| `--px-color-info-container`            | `#e9effd`               | Soft fill for info messages                            |
| `--px-color-on-info-container`         | `#1a46a7`               | Text and icons on a info container                     |
| `--px-color-background`                | `#f9fafc`               | The page behind everything                             |
| `--px-color-surface`                   | `#f5f5f5`               | Large, quiet areas such as sidebars                    |
| `--px-color-surface-bright`            | `#fafafa`               | Areas that should feel slightly lifted                 |
| `--px-color-surface-container-lowest`  | `#ffffff`               | Cards, fields and popovers                             |
| `--px-color-surface-container-low`     | `#fafafa`               | Sections inside a page                                 |
| `--px-color-surface-container`         | `#f5f5f5`               | Default container fill                                 |
| `--px-color-surface-container-high`    | `#eeeeee`               | Hovered or raised containers                           |
| `--px-color-surface-container-highest` | `#e0e0e0`               | The strongest container fill                           |
| `--px-color-on-surface`                | `#121212`               | Headings and body text                                 |
| `--px-color-on-surface-variant`        | `#6b6b6b`               | Helper text, captions and icons                        |
| `--px-color-white`                     | `#ffffff`               | Fixed white. It does not change with roles             |
| `--px-color-outline-1`                 | `rgb(18 18 18 / 0.1)`   | The softest divider                                    |
| `--px-color-outline-2`                 | `rgb(18 18 18 / 0.12)`  | A line between outline-1 and outline-3                 |
| `--px-color-outline-3`                 | `rgb(18 18 18 / 0.16)`  | Field borders and dividers                             |
| `--px-color-outline-4`                 | `rgb(18 18 18 / 0.2)`   | A line between outline-3 and outline-5                 |
| `--px-color-outline-5`                 | `rgb(18 18 18 / 0.24)`  | The strongest line                                     |
| `--px-color-outline-strong`            | `#8c8c8c`               | Border for inputs and controls                         |
| `--px-color-scrim`                     | `rgb(18 18 18 / 0.7)`   | The dimmed layer behind dialogs                        |
| `--px-color-control-track`             | `#e0e0e0`               | The track behind a toggle or a tab list                |
| `--px-color-control-border`            | `#bdbdbd`               | Borders of checkboxes, radios and switches             |
| `--px-color-control-border-strong`     | `#9e9e9e`               | A stronger border for controls                         |
| `--px-color-focus-ring`                | `rgb(122 62 237 / 0.2)` | The halo around a focused control                      |

## Typography

The typeface is `Nunito Sans` (`--px-font-family`). Weights: regular 400, medium 500, semibold 600, bold 700. Use the type tokens, not raw sizes.

| Style         | Size | Line height | Weight | Emphasised weight |
| ------------- | ---- | ----------- | ------ | ----------------- |
| `display-lg`  | 56px | 76px        | 400    | 500               |
| `display-md`  | 48px | 64px        | 400    | 500               |
| `display-sm`  | 40px | 54px        | 400    | 500               |
| `heading-lg`  | 32px | 44px        | 400    | 500               |
| `heading-md`  | 28px | 38px        | 400    | 500               |
| `heading-sm`  | 24px | 32px        | 400    | 500               |
| `title-lg`    | 20px | 26px        | 500    | 600               |
| `title-md`    | 16px | 22px        | 500    | 600               |
| `title-sm`    | 14px | 20px        | 500    | 600               |
| `label-lg`    | 14px | 20px        | 500    | 600               |
| `label-md`    | 12px | 16px        | 500    | 600               |
| `label-sm`    | 10px | 14px        | 500    | 600               |
| `body-lg`     | 16px | 24px        | 400    | 500               |
| `body-md`     | 14px | 20px        | 400    | 500               |
| `body-sm`     | 12px | 18px        | 400    | 500               |
| `caption-md`  | 12px | 16px        | 400    | 500               |
| `overline-md` | 10px | 15px        | 400    | 500               |

Each style is a set of four tokens: `--px-text-<group>-<size>-size`, `-line-height`, `-weight` and `-weight-emphasized`.

## Spacing

Space comes from one scale. Use `--px-space-<n>` for padding, margins and gaps.

| Token            | Value |
| ---------------- | ----- |
| `--px-space-0`   | 0px   |
| `--px-space-2`   | 2px   |
| `--px-space-4`   | 4px   |
| `--px-space-6`   | 6px   |
| `--px-space-8`   | 8px   |
| `--px-space-10`  | 10px  |
| `--px-space-12`  | 12px  |
| `--px-space-14`  | 14px  |
| `--px-space-16`  | 16px  |
| `--px-space-18`  | 18px  |
| `--px-space-20`  | 20px  |
| `--px-space-24`  | 24px  |
| `--px-space-28`  | 28px  |
| `--px-space-32`  | 32px  |
| `--px-space-40`  | 40px  |
| `--px-space-48`  | 48px  |
| `--px-space-56`  | 56px  |
| `--px-space-64`  | 64px  |
| `--px-space-80`  | 80px  |
| `--px-space-96`  | 96px  |
| `--px-space-128` | 128px |
| `--px-space-192` | 192px |
| `--px-space-256` | 256px |

## Radius

| Token              | Value  |
| ------------------ | ------ |
| `--px-radius-none` | 0px    |
| `--px-radius-2xs`  | 2px    |
| `--px-radius-xs`   | 4px    |
| `--px-radius-sm`   | 8px    |
| `--px-radius-md`   | 12px   |
| `--px-radius-lg`   | 16px   |
| `--px-radius-xl`   | 20px   |
| `--px-radius-2xl`  | 24px   |
| `--px-radius-3xl`  | 28px   |
| `--px-radius-4xl`  | 32px   |
| `--px-radius-5xl`  | 48px   |
| `--px-radius-full` | 1000px |

## Border width

| Token                          | Value |
| ------------------------------ | ----- |
| `--px-border-width-none`       | 0px   |
| `--px-border-width-default`    | 1px   |
| `--px-border-width-strong`     | 2px   |
| `--px-border-width-focus-ring` | 4px   |

## Sizes

Controls come in three heights. Icons come in five sizes.

| Token                  | Value |
| ---------------------- | ----- |
| `--px-size-control-sm` | 32px  |
| `--px-size-control-md` | 40px  |
| `--px-size-control-lg` | 48px  |
| `--px-size-icon-xs`    | 12px  |
| `--px-size-icon-sm`    | 16px  |
| `--px-size-icon-md`    | 20px  |
| `--px-size-icon-lg`    | 24px  |
| `--px-size-icon-xl`    | 32px  |

## Elevation

Shadows show layers. Use the down shadows for raised surfaces. Matching `--px-shadow-up-*` tokens exist for surfaces that cast upward.

| Token                  | Value                                                                            |
| ---------------------- | -------------------------------------------------------------------------------- |
| `--px-shadow-down-xs`  | `0px 1px 2px 0px rgb(18 18 18 / 0.04)`                                           |
| `--px-shadow-down-sm`  | `0px 1px 2px 0px rgb(18 18 18 / 0.08), 0px 1px 3px 0px rgb(18 18 18 / 0.1)`      |
| `--px-shadow-down-md`  | `0px 2px 4px -2px rgb(18 18 18 / 0.08), 0px 4px 8px -2px rgb(18 18 18 / 0.1)`    |
| `--px-shadow-down-lg`  | `0px 4px 6px -2px rgb(18 18 18 / 0.04), 0px 12px 16px -4px rgb(18 18 18 / 0.08)` |
| `--px-shadow-down-xl`  | `0px 8px 8px -4px rgb(18 18 18 / 0.04), 0px 20px 24px -4px rgb(18 18 18 / 0.08)` |
| `--px-shadow-down-2xl` | `0px 24px 48px -12px rgb(18 18 18 / 0.2)`                                        |
| `--px-shadow-down-3xl` | `0px 32px 64px -12px rgb(18 18 18 / 0.16)`                                       |

## Layout grid

- Desktop: 16 columns, 16px gutter, 16px margin
- Tablet: 12 columns, 24px gutter, 56px columns
- Mobile: 4 columns, 16px gutter, 16px margin

## States

Every interactive component uses the same states, so the same kind of control behaves the same way everywhere.

| State    | What changes                                                                          |
| -------- | ------------------------------------------------------------------------------------- |
| Enabled  | The resting look.                                                                     |
| Hover    | Buttons and chips get a soft shadow (`--px-shadow-down-md`). It never changes size.   |
| Focus    | A halo from `--px-color-focus-ring` appears around the control.                       |
| Pressed  | The hover shadow goes, so the control looks pushed in.                                |
| Disabled | The control fades to 60 percent opacity and ignores input.                            |
| Error    | A red border and tint, and a message below that says how to fix the problem, in text. |

```css
.control:hover:not(:disabled) {
  box-shadow: var(--px-shadow-down-md);
}
.control:active:not(:disabled) {
  box-shadow: none;
}
.control:focus-visible {
  box-shadow: 0 0 0 4px var(--px-color-focus-ring);
}
.control:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

## Accessibility

Pixxels aims to meet WCAG 2.2 level AA. That is a goal the system is designed and tested towards, not a certificate, and the system has not had an outside audit. Components still need to be checked in your own product, because content and layout change the result.

- Text needs a contrast ratio of at least 4.5 : 1 (3 : 1 for large text). The edge of a control, or an icon that carries meaning, needs at least 3 : 1.
- Use the real control. A button, link or field from the system already works with a keyboard and a screen reader.
- Fields have visible labels. Icon-only buttons have a name for screen readers.
- Text can grow and layouts can reflow. Check screens at 200 percent zoom.
- Motion is small and respects `prefers-reduced-motion`.

Contrast of the main pairs, calculated from the token values when this file is built:

| Use                  | Text                   | Background                 | Ratio     | AA   |
| -------------------- | ---------------------- | -------------------------- | --------- | ---- |
| Body text            | `on-surface`           | `surface-container-lowest` | 18.73 : 1 | Pass |
| Supporting text      | `on-surface-variant`   | `surface-container-lowest` | 5.33 : 1  | Pass |
| Primary button label | `on-primary`           | `primary`                  | 5.62 : 1  | Pass |
| Primary text on tint | `on-primary-container` | `primary-container`        | 7.80 : 1  | Pass |
| Error button label   | `on-error`             | `error`                    | 4.83 : 1  | Pass |
| Error text on tint   | `on-error-container`   | `error-container`          | 6.90 : 1  | Pass |
| Field border         | `outline-strong`       | `surface-container-lowest` | 3.36 : 1  | Pass |

## Content and writing

Write the way a helpful colleague would talk: plain, calm and direct.

- Say what happens. A label that names the result, such as "Delete project", beats "OK".
- Use the person's words, not the system's.
- Be brief. One idea to a sentence.
- Do not blame. Say what went wrong and how to fix it.
- Error messages say what went wrong, then how to fix it, next to the field.
- Empty states explain why they are empty and offer one next step.
- Use the same word for the same thing everywhere.
- Write dates as DD/MM/YYYY. Use numerals for numbers: "3 files", not "three files".
- Link text makes sense on its own. Write "See the grid values", not "Click here".

## Components

56 exports from `@pixxels/react`. Import them by name, for example `import { Button } from '@pixxels/react'`. The full props, types and defaults of every component are in [components.json](https://roghith002.github.io/pixxels-design-system/components.json).

| Component          | Summary                                                                                               | Docs                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `AdvancedSearch`   | A search bar with a category.                                                                         | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/advanced-search/)   |
| `Alert`            | Shows a message that needs attention.                                                                 | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/alert/)             |
| `Avatar`           | Shows a person by photo or initials.                                                                  | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/avatar/)            |
| `AvatarGroup`      | Shows a person by photo or initials.                                                                  | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/avatar/)            |
| `Badge`            | Labels the status of something.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/badge/)             |
| `Breadcrumbs`      | Shows where a page sits in the site.                                                                  | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/breadcrumbs/)       |
| `Button`           | Starts an action. Four variants, three sizes, icons before or after the label, and an optional count. | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/button/)            |
| `ButtonDropdown`   | A button that opens a menu of actions.                                                                | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/button-dropdown/)   |
| `CarouselBanner`   | Shows one banner at a time.                                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/carousel-banner/)   |
| `Checkbox`         | Lets people pick any number of options.                                                               | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/checkbox/)          |
| `CheckboxDropdown` | A compact menu where people tick several options.                                                     | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/checkbox-dropdown/) |
| `CheckboxGroup`    | Lets people pick any number of options.                                                               | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/checkbox/)          |
| `Chip`             | A small label that can be picked or removed.                                                          | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/chip/)              |
| `ChipDropdown`     | A small label that can be picked or removed.                                                          | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/chip/)              |
| `ChipInput`        | Turns typed words into removable chips.                                                               | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/chip-input/)        |
| `ColumnVisibility` | Lets people choose which table columns show.                                                          | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/column-visibility/) |
| `CountrySelect`    | Picks a country from a list with flags.                                                               | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/country-select/)    |
| `DatePicker`       | Picks a date or a range of dates.                                                                     | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/date-picker/)       |
| `DatePickerField`  | Picks a date or a range of dates.                                                                     | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/date-picker/)       |
| `DateRangePicker`  | Picks a date or a range of dates.                                                                     | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/date-picker/)       |
| `Drawer`           | A panel that slides in from the right.                                                                | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/drawer/)            |
| `FileUpload`       | Adds files by choosing or dropping them.                                                              | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/file-upload/)       |
| `Flag`             | Picks a country from a list with flags.                                                               | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/country-select/)    |
| `IconButton`       | Starts an action. Four variants, three sizes, icons before or after the label, and an optional count. | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/button/)            |
| `IndicatorBadge`   | Labels the status of something.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/badge/)             |
| `InfoTooltip`      | A short hint on hover or focus.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/tooltip/)           |
| `LabelledAvatar`   | Shows a person by photo or initials.                                                                  | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/avatar/)            |
| `MultiSelect`      | Picks several options from a list.                                                                    | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/multi-select/)      |
| `NumberStepper`    | Raises or lowers a number.                                                                            | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/number-stepper/)    |
| `Overlay`          |                                                                                                       | [docs](undefined)                                                                             |
| `Pagination`       | Shows data in rows and columns.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/table/)             |
| `PhoneInput`       | A phone field with a country calling code.                                                            | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/phone-input/)       |
| `Radio`            | Lets people pick exactly one option.                                                                  | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/radio/)             |
| `RadioGroup`       | Lets people pick exactly one option.                                                                  | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/radio/)             |
| `SearchField`      | Searches a list or a page.                                                                            | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/search-field/)      |
| `Select`           | Picks one option from a list.                                                                         | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/select/)            |
| `Sidebar`          | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/main-navigation/)   |
| `SidebarItem`      | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/main-navigation/)   |
| `SidebarMenuItem`  | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/main-navigation/)   |
| `SidebarSubItem`   | A small menu for the sections inside one main item.                                                   | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/sub-navigation/)    |
| `SidebarSubMenu`   | A small menu for the sections inside one main item.                                                   | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/sub-navigation/)    |
| `SidebarToggle`    | The side menu for the main areas of an app.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/main-navigation/)   |
| `Tab`              | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/tabs/)              |
| `Table`            | Shows data in rows and columns.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/table/)             |
| `TableImage`       |                                                                                                       | [docs](undefined)                                                                             |
| `TableToolbar`     | Shows data in rows and columns.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/table/)             |
| `TabList`          | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/tabs/)              |
| `TabPanel`         | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/tabs/)              |
| `Tabs`             | Switches between views of the same content.                                                           | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/tabs/)              |
| `TextArea`         | Lets people type a longer answer.                                                                     | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/text-area/)         |
| `TextField`        | Lets people type a short answer.                                                                      | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/text-field/)        |
| `Toast`            | A short message that hides by itself.                                                                 | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/toast/)             |
| `ToastProvider`    | A short message that hides by itself.                                                                 | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/toast/)             |
| `Toggle`           | Switches one setting on or off.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/toggle/)            |
| `Tooltip`          | A short hint on hover or focus.                                                                       | [docs](https://roghith002.github.io/pixxels-design-system/docs/components/tooltip/)           |
| `VisuallyHidden`   |                                                                                                       | [docs](undefined)                                                                             |

## Design and code stay in sync

`packages/tokens/src/tokens.json` is the source of truth for the code, and it mirrors the Figma file. The tokens package builds the CSS variables, JSON and TypeScript from it. To change a value, change the token, then rebuild.

## More for AI tools

- [llms.txt](https://roghith002.github.io/pixxels-design-system/llms.txt): a short index of the docs
- [llms-full.txt](https://roghith002.github.io/pixxels-design-system/llms-full.txt): all documentation in one file
- [components.json](https://roghith002.github.io/pixxels-design-system/components.json): every component with its props, types, defaults and tokens
