---
'@pixxels/react': minor
---

Closer match to the Figma file, with accessible colours.

- Button: Medium and Small sizes now have Figma's padding. Small icons are 16px.
- Alert and Toast: soft shadow, status-coloured action buttons, grey close icon.
- Chip: purple text, black when it has a remove icon.
- Text field, Text area and Select: 48px field box (72px with label), 10px side padding, new disabled look, Select menu rows with dividers.
- Drawer and Overlay: 2px background blur. Drawer uses the 2XL shadow.
- Tooltip: soft shadow and 16px line height.
- Badge: each status shows its own icon (pass `icon={false}` to hide it).
- Sidebar: item padding and a darker hover colour that keeps AA contrast.
- Table: Figma's cell padding. Date picker: 332px wide.
- Labelled avatar: name and email sizes follow the avatar size.
- Checkbox and Radio borders are darker so they pass 3:1 contrast.

Sizes now follow the 2/4/8 rule: Tabs Large 56, Tooltip 32, Alert 88, Toast 56, Table 40/56, Breadcrumbs 24/32, Labelled Avatar Small 32, Text Area 160. Input borders use the new `outline-strong` token (3.4:1 on white).
