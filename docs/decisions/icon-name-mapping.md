# Icon names: Figma to code

Status: approved by Roghith. Source: the Icons page in the Figma file `veNPKQxgwuV2yhE2HD5QC8`.

The code uses Phosphor Icons. Figma has 25 icon names that Phosphor does not have under the same name. Figma icon names are written without spaces, so every Figma name can be typed the same way in code. In code they are listed in `figmaIconNames` (package `@pixxels/icons`), so a Figma name can be looked up, for example `figmaIconNames.SuccessBadge`.

## Phosphor icons used for Figma names

| Figma name      | Code icon             | Note                                    |
| --------------- | --------------------- | --------------------------------------- |
| Close           | `X`                   |                                         |
| Chain           | `Link`                | Figma also has a different "Link" icon. |
| Unlink          | `LinkBreak`           |                                         |
| Column          | `Columns`             |                                         |
| Team            | `UsersThree`          |                                         |
| Attachment      | `Paperclip`           |                                         |
| Warning         | `WarningCircle`       | Circle with an exclamation mark.        |
| WarningTriangle | `Warning`             | Triangle with an exclamation mark.      |
| SuccessBadge    | `SealCheck`           |                                         |
| Expand          | `ArrowsOut`           |                                         |
| Delete          | `Trash`               |                                         |
| Neutral         | `Diamond`             | A generic diamond shape.                |
| Message         | `ChatCircle`          | A speech bubble.                        |
| SidePanel       | `SidebarSimple`       |                                         |
| Speaker         | `SpeakerHigh`         |                                         |
| SpeakerOff      | `SpeakerSlash`        |                                         |
| Flash           | `Lightning`           |                                         |
| FlashOff        | `LightningSlash`      |                                         |
| Zoom            | `MagnifyingGlassPlus` | Figma also has a Minus version.         |
| Home            | `House`               |                                         |

## Custom icons drawn in Figma

These five are exported from Figma as SVG and live in `packages/icons/src/custom`.

| Figma name         | Code icon            | What it looks like                 | Weights in Figma                          |
| ------------------ | -------------------- | ---------------------------------- | ----------------------------------------- |
| Clear              | `Clear`              | A tag with an x                    | Outline and Filled (same drawing in both) |
| NotificationCircle | `NotificationCircle` | A bell with a dot at the top right | Outline and Filled                        |
| Dashboard          | `Dashboard`          | Four panels                        | Outline and Filled                        |
| Paper              | `Paper`              | A page with lines of text          | Outline and Filled                        |
| Activity           | `Activity`           | A page with a pulse line and a dot | Outline and Filled (same drawing in both) |

## Open items for Figma

- Figma has 112 icons in each weight (Outline and Filled), so every icon exists in both weights. Clear and Activity are custom drawings that use the same shape in both weights, matching the code. If a different filled look is wanted, redraw them in Figma and update `packages/icons/src/custom`.
- Figma icon names were cleaned up: names with spaces became joined names ("Check Circle" is now "CheckCircle"), and the typo "Carter Up Down" is now "CaretUpDown". Because these now equal the Phosphor names, they no longer need an entry in `figmaIconNames`.
- Missing weights were added from the same Phosphor shapes the code uses, so the Figma icons and the code icons match.
- The Outline versions of "Notification" and "NotificationCircle" are identical drawings.
