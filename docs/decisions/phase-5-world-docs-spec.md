# Phase 5: the Pixxels world (docs site), draft plan

Status: draft, waiting for approval. Replaces the earlier plan of a normal Fumadocs site.

## The idea

The documentation is an explorable anime-style world. Visitors travel across it, click a place, and a panel opens with the documentation for that place. The world is the front door; the panel holds the real pages.

## Rules

- Pixxels is Roghith's personal project. Only his name and the Pixxels brand appear on the site.
- All art, characters, places and names are original. They are inspired by the feeling of shonen adventure worlds, but nothing is copied from any existing show, character, logo or design.
- The site is public.
- The world is the only visible way in (no separate "plain docs" button). Each place still gets its own web address so links, refresh and the back button work.

## The world

A mixed world: sky islands, sea, a village, mountains and ruins, joined by bridges, clouds and ships. The sky changes from bright day to sunset to a starry night as the traveller moves from the first place to the last. Pixxels purple is the magic colour: banners, glows and the hero's scarf.

## The places, in journey order

| #   | Place                    | Opens                                                        | Sky       |
| --- | ------------------------ | ------------------------------------------------------------ | --------- |
| 1   | Getting started          | Install, first component, how the packages fit together      | Day       |
| 2   | Foundations              | Colour, type, spacing, shape, shadows, tokens, icons         | Day       |
| 3   | Components               | Every component with live preview, code and props            | Afternoon |
| 4   | Design principles        | Why the system looks and works the way it does               | Afternoon |
| 5   | Accessibility            | Keyboard, screen readers, contrast, focus                    | Sunset    |
| 6   | Playground               | Try components live and change their settings                | Sunset    |
| 7   | Figma kit and resources  | Figma library, downloads, how to use them                    | Dusk      |
| 8   | Changelog and roadmap    | Releases and what is coming                                  | Night     |
| 9   | Contributing and licence | How to help, and the usage rules (use and modify, no resale) | Night     |

Later additions (not now): Patterns and templates, Content and writing.

## Travelling

- An original kid hero moves along a path between places when a place is clicked.
- The user can also drag or scroll to look around, jump to a place from a menu, and use the arrow keys and Enter.
- Motion respects the "reduce motion" setting of the visitor's device.

## The panel

- Opens from the right at half the screen width. The world stays visible and dimmed behind it.
- A button widens it to full screen for long pages. Esc or the close button returns to the map.
- On phones it is full screen.
- Content: normal documentation pages (headings, text, live component previews, code, props tables).

## Art plan

- Claude builds the art in code (layered SVG and CSS, with a few 3D touches such as a turning island and camera tilt), starting from simple shapes and improving after Roghith's corrections.
- First version uses simple placeholder art so the movement, panel and pages can be tested early.
- The hero is an original kid adventurer in a shonen style, with the Pixxels purple as a signature. Design is refined with Roghith's corrections.

## Build steps (each ends with a CI check and a screenshot review)

1. World shell: map, travel, places as clickable markers, half-width panel, web addresses, keyboard use, placeholder art.
2. Documentation engine: pages written in simple files (MDX), live previews of real components, search.
3. Content: write the pages for every place from the code and the Figma notes.
4. Art pass 1: islands, sea, sky, hero, bridges and ships in the chosen style.
5. Day-to-night sky, 3D touches and animation polish.
6. Phones and tablets, speed tuning, accessibility check.

## Open questions

- The world's name and the hero's name.
- Sound: none, optional music, or sound effects on click.
- Where the site is hosted (decided later).
