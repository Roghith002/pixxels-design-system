# Phase 1: Token spec and Figma change list

Status: **Phase 1 applied in Figma on 2026-11-23. Backup copy of the file exists.**
Source of truth: the Figma file "Pixxels Design System". Nothing in Figma has been changed yet.

## 1. Decisions log

| #   | Decision                                                                                           | By                                      |
| --- | -------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1   | Build everything from scratch; the old ChatGPT code is left alone                                  | Roghith                                 |
| 2   | Desktop only for now. No dark mode, tablet or mobile yet                                           | Roghith                                 |
| 3   | Any cleanup or renaming needs Roghith's approval first                                             | Roghith                                 |
| 4   | Surface colours get a proper light-to-dark scale, and control colours get their own roles          | Claude (design lead), Roghith delegated |
| 5   | Add a blue Info colour set                                                                         | Roghith                                 |
| 6   | Toggle state "Typed" is renamed "Pressed"                                                          | Roghith                                 |
| 7   | Typos, state-name consistency, radius names, focus and control tokens are all approved as proposed | Claude (design lead), Roghith delegated |

## 2. Colour

### 2.1 Primitives (unchanged, except the new Info ramp)

Each colour has a 50 to 900 scale and opacity steps (10 to 90). Neutral also has black and white opacity ramps.

| Step | Primary   | Success   | Warning   | Error     | **Info (new)** |
| ---- | --------- | --------- | --------- | --------- | -------------- |
| 50   | `#f2ecfd` | `#e8f2ec` | `#fef5e7` | `#fce9e9` | `#e9effd`      |
| 100  | `#d6c3f9` | `#b6d8c3` | `#fce1b3` | `#f4bcbc` | `#bbcff9`      |
| 200  | `#c2a6f7` | `#93c5a6` | `#fad28f` | `#ef9b9b` | `#9bb7f6`      |
| 300  | `#a67ef3` | `#62aa7d` | `#f8be5c` | `#e86e6e` | `#6d97f2`      |
| 400  | `#9565f1` | `#449964` | `#f7b13c` | `#e35151` | `#5182ef`      |
| 500  | `#7a3eed` | `#15803d` | `#f59e0b` | `#dc2626` | `#2563eb`      |
| 600  | `#6f38d8` | `#137437` | `#df900a` | `#c82323` | `#225ad6`      |
| 700  | `#572ca8` | `#0f5b2b` | `#ae7008` | `#9d1b1b` | `#1a46a7`      |
| 800  | `#432282` | `#0c4621` | `#875706` | `#791515` | `#143681`      |
| 900  | `#331a64` | `#09361a` | `#674205` | `#5c1010` | `#102962`      |

The Info ramp was generated with the same tint and shade ratios as your four existing ramps (tints mix 10, 31, 46, 67 and 80 percent of the colour into white; shades mix 9, 29, 45 and 58 percent black into the base). I checked the method by regenerating your Primary ramp: it matches to within 1 unit per channel. Info 500 is `#2563eb` because white text on it passes AA contrast (5.17:1); the lighter `#3b82f6` does not (3.68:1).

Neutral: 50 `#ffffff`, 100 `#fafafa`, 150 `#f9fafc`, 200 `#f5f5f5`, 300 `#eeeeee`, 400 `#e0e0e0`, 500 `#bdbdbd`, 600 `#9e9e9e`, 700 `#6b6b6b`, 800 `#424242`, 900 `#121212`.

### 2.2 Semantic roles

| Group           | Role                                                            | Points to (primitive)                                               |
| --------------- | --------------------------------------------------------------- | ------------------------------------------------------------------- |
| Primary         | primary / on-primary / primary-container / on-primary-container | Primary-500 / Neutral-50 / Primary-50 / Primary-700                 |
| Success         | success / on-success / success-container / on-success-container | Success-500 / Neutral-50 / Success-50 / Success-700                 |
| Warning         | warning / on-warning / warning-container / on-warning-container | Warning-500 / **Neutral-900** / Warning-50 / **Warning-800**        |
| Error           | error / on-error / error-container / on-error-container         | Error-500 / Neutral-50 / Error-50 / Error-700                       |
| **Info (new)**  | info / on-info / info-container / on-info-container             | Info-500 / Neutral-50 / Info-50 / Info-700                          |
| Text on surface | on-surface / on-surface-variant / white                         | Neutral-900 / Neutral-700 / Neutral-50                              |
| Outline         | outline-1 to outline-5                                          | Black at 10, 12, 16, 20, 24 percent                                 |
| Special         | scrim                                                           | Black at 70 percent                                                 |
| **Focus (new)** | focus-ring (drawn as a 4px ring)                                | Primary at 20 percent (this is what your Figma buttons already use) |

### 2.3 Surfaces (rebuilt as a proper scale)

Today the "Surface Container" names are out of order: the white card colour is called "Container", and the greys called "Container Low" and "Container High" are really used for a toggle track and a checkbox border. The fix:

| New role                  | Value     | Replaces (old name)                           |
| ------------------------- | --------- | --------------------------------------------- |
| background                | `#f9fafc` | Background (unchanged)                        |
| surface                   | `#f5f5f5` | Surface (unchanged)                           |
| surface-bright            | `#fafafa` | Surface Bright (unchanged)                    |
| surface-container-lowest  | `#ffffff` | **Surface Container** (the white card colour) |
| surface-container-low     | `#fafafa` | new                                           |
| surface-container         | `#f5f5f5` | new                                           |
| surface-container-high    | `#eeeeee` | Surface Container Lowest                      |
| surface-container-highest | `#e0e0e0` | new                                           |

Control roles (so the greys keep their look but get honest names):

| New role              | Value     | Replaces (old name)       | Where it's used today |
| --------------------- | --------- | ------------------------- | --------------------- |
| control-track         | `#e0e0e0` | Surface Container Low     | Toggle off track      |
| control-border        | `#bdbdbd` | Surface Container High    | Checkbox border       |
| control-border-strong | `#9e9e9e` | Surface Container Highest | Not found yet         |

Result: components look the same as they do now. I found these uses by scanning the Table, Check Box, Alerts and Drawer pages only. A full-file scan runs before any Figma change.

## 3. Names in code

Pattern: `--px-<group>-<name>`. Examples: `--px-color-primary-500`, `--px-color-primary-a30`, `--px-color-on-primary-container`, `--px-color-surface-container-lowest`, `--px-space-12`, `--px-radius-md`, `--px-shadow-down-md`, `--px-text-body-md-size`.

## 4. Other foundations (unchanged values)

- **Font:** Nunito Sans. Weights: Regular 400, Medium 500, SemiBold 600, Bold 700.
- **Type scale (Desktop):** Display L/M/S 56/76, 48/64, 40/54. Heading L/M/S 32/44, 28/38, 24/32. Title L/M/S 20/26, 16/22, 14/20. Label L/M/S 14/20, 12/16, 10/14. Body L/M/S 16/24, 14/20, 12/18. Each has a Default and an Emphasized weight.
- **Spacing:** 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128, 192, 256.
- **Elevation:** 7 levels (XS to 3XL), each with a Down and an Up version.
- **Grid (Desktop):** 16 columns, 16px gutter, 16px margin.

### Radius (names from xl up are new)

| Figma name                  | Value | Code name |
| --------------------------- | ----- | --------- |
| None                        | 0     | none      |
| Extra Extra Small           | 2     | 2xs       |
| Extra Small                 | 4     | xs        |
| Small                       | 8     | sm        |
| Medium                      | 12    | md        |
| Large                       | 16    | lg        |
| Large Increased             | 20    | **xl**    |
| Extra Large                 | 24    | **2xl**   |
| Extra Large Increased       | 28    | **3xl**   |
| Extra Extra Large           | 32    | **4xl**   |
| Extra Extra Large Increased | 48    | **5xl**   |
| Full                        | 1000  | full      |

## 5. Figma change list (to apply later, with your OK)

**Names (approved):**

- Country Dropdown: "Selectd" to "Selected", "Dropdown\_ Down" to "Dropdown Down".
- Nested Dropdown: "Muli Select" to "Multi Select".
- Chips: "Down Carter" to "Down Caret".
- Search: "Advance Search" to "Advanced Search".
- Component names: "Check_box_Input" to "Check Box Input", "Radio button Input" to "Radio Button Input", "Button dropdown" to "Button Dropdown", "toggle" to "Toggle", "Singleselection Dropdown" to "Single Select Dropdown", "Multiselection Dropdown" to "Multi Select Dropdown".
- Breadcrumbs size "large" to "Large".
- Button: state "Disable" to "Disabled"; sizes "Large (48px)" etc. to "Large", "Medium", "Small".
- Hover: every "Hovered" to "Hover".
- Toggle: state "Typed" to "Pressed".
- Tooltip arrows: one style, "Top Left / Top Center / Top Right / Bottom Left / Bottom Center / Bottom Right / Left Center / Right Center".

**Tokens (approved):**

- Radius variables renamed as in section 4.
- Add the Info variables (primitives and semantic roles).
- Add focus-ring and the three control roles.
- Rebuild the surface variables as in section 2.3, then re-link the nodes that used the old names.

**Not changed:** all existing colour values, type, spacing, elevation and grids.

## 6. Accessibility fixes (applied)

White text on the old filled Success, Error and Warning colours was below the AA minimum (4.5:1). Fixed as follows:

| Item                             | Before      | After                        | Contrast           |
| -------------------------------- | ----------- | ---------------------------- | ------------------ |
| Success 500                      | `#16a34a`   | `#15803d` (ramp regenerated) | 5.02:1             |
| Error 500                        | `#ef4444`   | `#dc2626` (ramp regenerated) | 4.83:1             |
| Text on Warning                  | white       | Neutral-900 `#121212`        | 8.72:1             |
| Text on Warning container        | Warning-700 | Warning-800                  | 5.72:1             |
| On Surface Variant (Neutral-700) | `#757575`   | `#6b6b6b`                    | 4.9:1 on `#f5f5f5` |

## 7. Applied in Figma (2026-11-23)

- Variant and component names: typos, "Hover" and "Disabled" consistency, Toggle "Pressed", Button sizes, Tooltip arrows.
- Radius variables XL to 5XL renamed.
- Surface variables rebuilt; Control (Track, Border, Border Strong) and Focus Ring added; the existing components kept their look because variables were renamed in place.
- Info colours added (24 variables) and the Info variants of Alerts, Toast and Badge now use them.
- Contrast fixes from section 6.
- Result: Color collection 175 variables (was 148), no duplicate names.

## 8. Open items for later

- All variables still use "All scopes" in Figma. Setting proper scopes (for example fill-only for colours) is a clean-up for a later pass.
- Dropdown states still mix "Dropdown_Up" and "Dropdown Up". Standardise when the Dropdown component is built (Phase 4).
- In filled Warning alerts, the action button labels use the amber colour on a light button (low contrast). Review when the Alert component is built (Phase 4).
- Tablet, mobile and dark mode remain out of scope.
