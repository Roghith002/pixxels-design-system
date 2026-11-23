# Phase 4, Wave 2: form controls (draft, read from Figma)

Status: waiting for approval. Source: Figma file `veNPKQxgwuV2yhE2HD5QC8`, component pages.

## Text Field (128 variants)

- Type: Text, Chips. Field Icon: No, Yes. Supporting Text: No, Yes. Label Icon: No, Yes.
- States: Default, Focused, Typing, Typed, Default_Error, Typed_Error, Default_Disabled, Typed_Disabled.
- Layout: label on top (14 Medium, with `*` for required and an optional info icon), then the field (48px high, radius 4, 1px Outline 2 border, Surface Container Lowest fill, padding 14/10, placeholder 14 Regular in On Surface Variant), then supporting text (12 Regular).
- Chips type: the field holds removable Chips (several values in one field).

## Text Area (64 variants)

- Same states, label, supporting text and Chips type as Text Field. Taller field (184px in the Figma sample).

## Check Box (30 variants) and Check Box Input (20 variants)

- Check Box: Unselected, Indeterminate, Selected, plus the Error version of each. States: Default, Focused, Pressed, Disabled, Hover.
- Check Box Input is the labelled version: label, optional icon, optional supporting text. A group lays several of them out (16px gap, 24px high rows).

## Radio Button (20 variants) and Radio Button Input (20 variants)

- Radio Button: Unselected, Selected, plus Error versions. States as for Check Box.
- Radio Button Input is the labelled version, same as above.

## Toggle (30 variants)

- Type: Off, On. Size: Small, Medium, Large (Medium is 48 x 24, round track, white 20px knob). States: Default, Focused, Disabled, Hover, Pressed.
- Off track uses the Control Track colour.

## Search (96 + 9 variants)

- Search Field: Size Large (48) or Small (32). Type: Search Field or Search With Button. Dropdown: None, With Icon, Without Icon.
- States: Default, Hover, Focused, Typing, Typed, No Results, Disabled, Typing Empty.
- Advanced Search (9 variants): adds a Filter. States include Filter and Filter Selected.

## File Upload (5 variants)

- States: Default, Drag and Drop, Uploading, Uploaded, Error.
