# Component names: Figma to code

Status: approved by Roghith. Source: the Components pages in the Figma file `veNPKQxgwuV2yhE2HD5QC8`.

## The rule

A Figma component name is the same as its code name, written without spaces (for example `TextField`). Small building blocks that only exist inside a component keep readable names with spaces (for example "Underline Tab Components"). Page titles in Figma stay as normal headings.

## Names that match

| Figma component  | Code                                      | Notes                                                   |
| ---------------- | ----------------------------------------- | ------------------------------------------------------- |
| Alert            | `Alert`                                   |                                                         |
| Avatar           | `Avatar`, `LabelledAvatar`, `AvatarGroup` | Figma "Type" covers Text, Icon, Image, Labelled, Group. |
| Badge            | `Badge`                                   |                                                         |
| IndicatorBadge   | `IndicatorBadge`                          |                                                         |
| Overlay          | `Overlay`                                 | Was "Background Overlay".                               |
| Button           | `Button`, `IconButton`                    | "Icon: Only Icon" is `IconButton`.                      |
| Breadcrumbs      | `Breadcrumbs`                             |                                                         |
| CarouselBanner   | `CarouselBanner`                          |                                                         |
| Checkbox         | `Checkbox`                                | Was "Check Box".                                        |
| CheckboxGroup    | `CheckboxGroup`                           | Was "Check Box Input".                                  |
| Radio            | `Radio`                                   | Was "Radio Button".                                     |
| RadioGroup       | `RadioGroup`                              | Was "Radio Button Input".                               |
| Chip             | `Chip`                                    | Was "Chips".                                            |
| DatePicker       | `DatePicker`, `DateRangePicker`           | Figma "Type" includes the range looks.                  |
| DatePickerField  | `DatePickerField`                         |                                                         |
| Drawer           | `Drawer`                                  |                                                         |
| Select           | `Select`                                  | Was "Single Select Dropdown".                           |
| MultiSelect      | `MultiSelect`                             | Was "Multi Select Dropdown".                            |
| ButtonDropdown   | `ButtonDropdown`                          |                                                         |
| ChipDropdown     | `ChipDropdown`                            |                                                         |
| CheckboxDropdown | `CheckboxDropdown`                        | On the Table page.                                      |
| FileUpload       | `FileUpload`                              |                                                         |
| Sidebar          | `Sidebar`                                 | Was "Main Navigation".                                  |
| SidebarMenuItem  | `SidebarMenuItem`                         | Was "Main Navigation Button".                           |
| SidebarSubMenu   | `SidebarSubMenu`                          | Was "Sub Navigation".                                   |
| SidebarSubItem   | `SidebarSubItem`                          | Was "Sub Navigation Button".                            |
| SidebarToggle    | `SidebarToggle`                           |                                                         |
| SearchField      | `SearchField`                             |                                                         |
| AdvancedSearch   | `AdvancedSearch`                          |                                                         |
| NumberStepper    | `NumberStepper`                           | Was "Stepper".                                          |
| Table            | `Table`                                   |                                                         |
| TableToolbar     | `TableToolbar`                            |                                                         |
| Pagination       | `Pagination`                              |                                                         |
| Tabs             | `Tabs`, `TabList`, `Tab`, `TabPanel`      | Figma "Width: Expand / Shrink" is `expand`.             |
| TextField        | `TextField`, `ChipInput`                  | Figma "Type: Chips" is `ChipInput`.                     |
| TextArea         | `TextArea`, `ChipInput`                   | `ChipInput` with `multiline`.                           |
| Toast            | `Toast`, `useToast`                       |                                                         |
| Toggle           | `Toggle`                                  |                                                         |
| Tooltip          | `Tooltip`                                 |                                                         |
| InfoTooltip      | `InfoTooltip`                             | Was "Info with Tooltip".                                |

## Differences that are on purpose

- Figma sizes are words (Large, Medium, Small). Code uses `lg`, `md`, `sm`.
- Hover, Pressed and Focused are separate variants in Figma. In code they come from CSS.
- Button uses `variant` in code because `type` is already a button attribute in HTML. Figma calls it "Type".
- "Avatar Images" and "Image" in Figma are sample content for the docs pages only.

## Not matched yet

- **Figma only (planned):** Nested Dropdown, Country Dropdown, Phone Number.
- **Design only:** Slot is a layout placeholder and has no code.
- **SearchField suggestions:** Figma's SearchField has a "Dropdown" property (None, With Icon, Without Icon). It shows a list of suggestions under the field while typing. The code SearchField has no suggestions list yet.
- **Code only:** `Field` (shared label and message shell) and `VisuallyHidden` (screen-reader-only text) are building blocks and have no Figma component.
