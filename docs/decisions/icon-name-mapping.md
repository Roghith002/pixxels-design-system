# Icon names: Figma to code

Status: approved by Roghith. Source: the Icons page in the Figma file `veNPKQxgwuV2yhE2HD5QC8`.

The code uses Phosphor Icons. Figma has 29 icon names that Phosphor does not have under the same name. In code they are listed in `figmaIconNames` (package `@pixxels/icons`), so a Figma name can be looked up, for example `figmaIconNames['Success Badge']`.

## Phosphor icons used for Figma names

| Figma name       | Code icon             | Note                                                                                                |
| ---------------- | --------------------- | --------------------------------------------------------------------------------------------------- |
| Close            | `X`                   |                                                                                                     |
| Chain            | `Link`                | Figma also has a different "Link" icon.                                                             |
| Unlink           | `LinkBreak`           |                                                                                                     |
| Column           | `Columns`             |                                                                                                     |
| Team             | `UsersThree`          |                                                                                                     |
| Attachment       | `Paperclip`           |                                                                                                     |
| Warning          | `WarningCircle`       | Circle with an exclamation mark.                                                                    |
| Warning Triangle | `Warning`             | Triangle with an exclamation mark.                                                                  |
| Success Badge    | `SealCheck`           |                                                                                                     |
| Expand           | `ArrowsOut`           |                                                                                                     |
| Delete           | `Trash`               |                                                                                                     |
| Play Circle      | `PlayCircle`          | Figma also has a different "Play" icon.                                                             |
| Neutral          | `Diamond`             | A generic diamond shape.                                                                            |
| Message          | `ChatCircle`          | A speech bubble.                                                                                    |
| Arrow Line Left  | `ArrowLineLeft`       |                                                                                                     |
| Check Circle     | `CheckCircle`         | Figma has "Check Circle" in Outline only and "CheckCircle" in Filled only: one icon, two spellings. |
| Carter Up Down   | `CaretUpDown`         | The Figma name has a typo ("Carter").                                                               |
| Side Panel       | `SidebarSimple`       |                                                                                                     |
| Speaker          | `SpeakerHigh`         |                                                                                                     |
| Speaker Off      | `SpeakerSlash`        |                                                                                                     |
| Flash            | `Lightning`           |                                                                                                     |
| Flash Off        | `LightningSlash`      |                                                                                                     |
| zoom             | `MagnifyingGlassPlus` | Figma also has a Minus version.                                                                     |
| Home             | `House`               |                                                                                                     |

## Custom icons drawn in Figma

These five are exported from Figma as SVG and live in `packages/icons/src/custom`.

| Figma name          | Code icon            | What it looks like                 | Weights in Figma                           |
| ------------------- | -------------------- | ---------------------------------- | ------------------------------------------ |
| Clear               | `Clear`              | A tag with an x                    | Outline only (Fill draws the same shape)   |
| Notification Circle | `NotificationCircle` | A bell with a dot at the top right | Outline and Filled                         |
| Dashboard           | `Dashboard`          | Four panels                        | Outline and Filled                         |
| Paper               | `Paper`              | A page with lines of text          | Outline and Filled                         |
| Activity            | `Activity`           | A page with a pulse line and a dot | Filled only (Regular draws the same shape) |

## Open items for Figma

- Figma has no Outline version of Activity and no Filled version of Clear. They should be drawn if both weights are wanted.
- "Check Circle" and "CheckCircle" are the same icon under two spellings and could be renamed to match. This is only done with approval.
- The Outline versions of "Notification" and "Notification Circle" are identical drawings.
