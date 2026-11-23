# Phase 4, Wave 3: navigation and overlays (draft, read from Figma)

Status: waiting for approval. Source: Figma file `veNPKQxgwuV2yhE2HD5QC8`, component pages.

## Tabs

- Type: Underline, Tonal, Filled. Size: Large, Small. Layout: Expand (tabs share the full width) or Shrink (tabs are as wide as their label).
- Each tab: Selected or Unselected, states Default, Hover, Pressed, Focused, Disabled, with an optional Badge.
- Label 16 SemiBold when selected (Primary colour), 16 Medium when not (On Surface Variant). Padding 16 / 12, 54px high.
- Underline: Primary line under the selected tab on a grey base line. Tonal: Primary Container fill with a Primary border. Filled: Primary fill with On Primary text. Tonal and Filled tabs have radius 4.

## Breadcrumbs

- Items: Selected (current page), Unselected (links), Collapsed and Overflow ("..."). Size: Large (20 Medium) or Small (14 Regular). States Default, Hover, Pressed, Focused, Disabled. A caret separates the items.

## Navigation (a sidebar)

- Main Navigation: Open (240 wide) or Closed (icon only). Primary-coloured background, items in On Primary.
- Main Navigation Button: With Icon, Only Icon, Menu Icon. States Default, Selected, Hover. 48px high, radius 4.
- Sub Navigation: a smaller menu of Sub Navigation Buttons inside a rounded box (radius 8).
- Sidebar Toggle: opens and closes the sidebar, shows the logo.

## Stepper

- This is a number input with a minus button, a number and a plus button (164 x 48), with a label above and optional sub text.
- States: Default, Pressed, Focused, Error, Disabled.

## Tooltip

- Dark box (Neutral 800), radius 8, white 12 Medium text, optional description. The arrow can sit at 8 positions (top, bottom, left, right, in the centre or at an end) or be hidden.
- Also: Info with Tooltip (info icon that shows a tooltip) and Icon Button Tooltip (round 32px icon button).

## Toast

- A full-width bar, 56px high, radius 4, padding 12 / 20. Status: Success, Warning, Error, Info, Neutral. Optional action button on the right. Status Container fill, 1px border at 40% of the status colour, icon, text 16 Regular.

## Drawer

- A panel that slides in from the right over the Background Overlay. Size: Large (600 wide) or Small. Header with a bottom line, scrolling body, footer with a top line (for buttons).
