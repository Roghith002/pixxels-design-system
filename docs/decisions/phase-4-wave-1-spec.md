# Phase 4, Wave 1: component spec (draft, read from Figma)

Status: waiting for approval. Source: Figma file `veNPKQxgwuV2yhE2HD5QC8`, component pages.

## Button (420 variants)

- Type: Filled, Tonal, Outline, Text. State: Default, Hover, Disabled, Focused, Pressed. Size: Large, Medium, Small.
- Icon: None, Left, Right, Both, Only Icon. Number Count: Yes, No.
- Large: 48px high, padding 12, font 16/24. Medium: 40px, padding 8, font 16/24. Small: 32px, padding 6, font 14/20. Radius 4 (`--px-radius-xs`). Icon 24px (Large, Medium) and 20px (Small).
- Filled: Primary fill, On Primary text. Tonal: Primary Container fill, Primary text (On Primary Container on hover and pressed). Outline: Surface Container Lowest fill, Primary border and text. Text: no fill, Primary text.
- Focused: Primary at 20% outline ring (the shared focus ring). Disabled: 60% opacity. Hover: has a shadow effect.

## Badge

- Badge: Neutral, Info, Warning, Success, Error. 32px high, padding 6, radius 8 (`--px-radius-sm`), 1px border at 30% of the status colour, status Container fill, status colour text (14 Medium), optional 20px icon.
- Indicator Badge (count): Large, Medium, Small. Radius full, On Primary Container fill, 12 SemiBold text.

## Avatar

- Type: Text, Icon, Image, Labelled, Group. Size: Large 48, Medium 40, Small 32. Round (full radius). Labelled adds name (14 SemiBold) and email (12 Regular, On Surface Variant).

## Chips

- Leading Icon: No, Yes, Image. Tail Icon: No, Close, Down Caret. State: Default, Hover, Focused, Disabled. Size: Large 32px, Small 24px. Radius 8, Primary Container fill, 1px border Primary at 30%, label 14 Medium.

## Alerts

- Status: Success, Warning, Error, Info, Neutral. Type: Filled, Tonal. Icon: Top, Left. Heading: Yes, No. Actions: Yes, No.
- 600px wide in Figma, radius 4, 4px status stripe on the left, padding 20, gap 12, Close icon 24px.

## Background Overlay

- Full-screen layer using the Scrim colour. Used under Drawer and other overlays.

## Slot

- A docs-only placeholder ("Swap with another component"). Not shipped in code.
