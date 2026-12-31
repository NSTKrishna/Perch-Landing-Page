---
name: Perch
description: A Mac desktop seen from the notch down. Daylight sky, white paper, and pure black notch objects hanging from edges.
colors:
  notch: "#000000"
  on-notch: "#f5f5f7"
  on-notch-2: "#a1a1a8"
  ink: "#0a0a0a"
  ink-2: "#53535c"
  paper: "#ffffff"
  mist: "#f4f4f6"
  line: "#e6e6eb"
  ink-hover: "#2a2a30"
  paper-hover: "#e4e4ea"
  sky-deep: "#3e8bf0"
  sky: "#a0ccfc"
  sky-pale: "#e8f2ff"
  peach: "#f7d9cb"
  peach-pale: "#fcece4"
  lilac: "#dcd9fb"
  lilac-pale: "#eeecfd"
  butter: "#f6e7b4"
  butter-pale: "#fbf3d8"
  mint: "#cfead9"
  mint-pale: "#e6f5ec"
  claude: "#d97757"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.1rem + 5.2vw, 5rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.3rem + 3.2vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.32rem + 0.6vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.52
    letterSpacing: "-0.006em"
  small:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 550
    lineHeight: 1
    letterSpacing: "-0.012em"
  label-small:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
rounded:
  pill: "999px"
  keycap: "0.875rem"
  command: "1.25rem"
  notch: "1.375rem"
  card: "2rem"
  panel: "2.5rem"
spacing:
  grid-gap: "1rem"
  grid-gap-wide: "1.25rem"
  card: "1.75rem"
  card-wide: "2.25rem"
  column-gap: "3.5rem"
  section: "6rem"
  section-md: "8rem"
  section-lg: "10rem"
  shell-gutter: "clamp(1.25rem, 0.5rem + 3vw, 2.5rem)"
components:
  button-download:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.75rem"
    height: "3.5rem"
  button-download-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.paper}"
  button-download-small:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.25rem"
  button-download-on-notch:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.25rem"
  button-download-on-notch-hover:
    backgroundColor: "{colors.paper-hover}"
    textColor: "{colors.ink}"
  button-film:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3.5rem"
  button-copy:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    typography: "{typography.label-small}"
    rounded: "{rounded.pill}"
    padding: "0 0.75rem"
    height: "2.25rem"
  button-copy-hover:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
  card-wallpaper:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "2.25rem"
  card-notch:
    backgroundColor: "{colors.notch}"
    textColor: "{colors.on-notch}"
    rounded: "{rounded.card}"
    padding: "2.25rem"
  notch-bar:
    backgroundColor: "{colors.notch}"
    textColor: "{colors.on-notch}"
    rounded: "{rounded.notch}"
    height: "3.25rem"
  command-line:
    backgroundColor: "{colors.notch}"
    textColor: "{colors.on-notch}"
    typography: "{typography.mono}"
    rounded: "{rounded.command}"
    padding: "0.5rem 0.5rem 0.5rem 1.25rem"
  keycap:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.keycap}"
  keycap-lit:
    backgroundColor: "{colors.notch}"
    textColor: "{colors.on-notch}"
    rounded: "{rounded.keycap}"
  step-number:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    size: "2.25rem"
  disclosure-toggle:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.25rem"
---

# Design System: Perch

## Overview

**Creative North Star: "The Desktop From the Notch Down"**

The page is a Mac desktop. The browser's top edge is the screen's top edge, a daylight sky is the wallpaper, and the real notch, recorded from the app, hangs from that edge at life size and answers the pointer. Below the first screen the sky fades into white paper, and everything that follows is either paper with ink on it, a small desktop of its own (a pastel wallpaper card with a recording hanging from its edge), or a black notch object carrying words.

The system is light, flat and quiet. One typeface, set tight and medium-heavy. One black, reserved for the notch and the things shaped like it. Colour comes from two places only: wallpapers (sky and four pastels) and the recordings themselves, which bring the agents' own terracotta and indigo with them. Three things move by themselves: the recordings, the snow over the hero's sky and the running lines of a call. One switch stops all of them.

It was built against the category default of a dark hero with a glow and a floating device mock-up. Nothing here glows, and the product is never drawn: it is shown as footage with a transparent background, sitting on the wallpaper as it would on a desk.

**Key Characteristics:**
- A sky wallpaper that fades to white paper; daylight, not dark mode.
- Pure black notch shapes that hang from an edge: flat where they attach, round where they hang, with two small outward ears.
- Pastel wallpaper cards, each a two-stop vertical gradient, each holding a real recording flush to its edge.
- Inter only, weight 600 for headings with tight negative tracking; mono reserved for commands, paths and key names.
- Fully round pill controls in ink black or paper white; no outlines, no borders on buttons.
- Flat surfaces. The only shadows on the page belong to the physical keycaps.
- Hairlines, not boxes, for lists and steps.

## Colors

Black and white carry the interface; sky and pastel are wallpaper; the agents' colours arrive only inside recordings.

### Primary
- **Notch Black** (#000000): the notch and everything shaped like it. The drop-down section bar, the privacy panel, the footer, the film card, the dark feature card, the Terminal command line, and keycaps once the whole shortcut is down. It is the only pure black on the page.
- **On-Notch White** (#f5f5f7): headings, primary text and active links on Notch Black.
- **On-Notch Grey** (#a1a1a8): running text, inactive links and captions on Notch Black (7.9:1).

### Secondary
- **Sky Deep** (#3e8bf0): the top of the sky photograph; also the browser theme colour while the hero is in view, so the browser's own bar continues the sky.
- **Sky** (#a0ccfc) and **Sky Pale** (#e8f2ff): the sky as a flat wallpaper. Sky to Sky Pale fills the status card; Sky Pale to Paper is the band the privacy panel hangs in.

### Tertiary
- **Peach** (#f7d9cb) to **Peach Pale** (#fcece4), **Lilac** (#dcd9fb) to **Lilac Pale** (#eeecfd), **Butter** (#f6e7b4) to **Butter Pale** (#fbf3d8), **Mint** (#cfead9) to **Mint Pale** (#e6f5ec): card wallpapers. Each card runs top to bottom from the fuller tone to its pale partner. One pastel per card, never two in one card, never as text or as a control colour.
- **Claude Terracotta** (#d97757): the text caret. On the page's own chrome it appears nowhere else; the terracotta and indigo a visitor sees are inside the recordings.

### Neutral
- **Ink** (#0a0a0a): headings and primary text on paper and on wallpapers, the primary pill button, step numbers, the focus ring and text selection.
- **Ink 2** (#53535c): running text and lead paragraphs on paper (7.6:1). On wallpaper cards and the sky, running text is Ink at 70 to 75 percent opacity instead, so it takes on the wallpaper's tint.
- **Paper** (#ffffff): the page; the button colour on Notch Black; at 65 percent opacity, the secondary pill over the sky.
- **Mist** (#f4f4f6): the fill of small round controls on paper (the disclosure toggle, the copy button).
- **Line** (#e6e6eb): hairlines between list rows and steps; the hover fill of Mist controls. On Notch Black the hairline is On-Notch White at 14 percent.
- **Ink Hover** (#2a2a30) and **Paper Hover** (#e4e4ea): the hover fills of the ink and paper pills.

### Named Rules
**The One Black Rule.** Pure black (#000000) is the notch's colour and is used only for surfaces: notch shapes and cards that stand in for them. Text and pill buttons on light surfaces are Ink (#0a0a0a). If a black surface is neither a notch shape nor a container of footage or facts, it should not be black.

**The Wallpaper Rule.** Pastel and sky are wallpapers: they fill a whole card or band, top to bottom, fuller tone to pale. They are never used for text, borders, icons, badges or buttons.

**The Borrowed Colour Rule.** The agents' colours belong to the agents. They reach the page inside recordings of the app, not as page accents.

## Typography

**Display Font:** Inter, variable with the optical-size axis (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Inter (same family)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SF Mono, Menlo, monospace), not preloaded

**Character:** One family doing every job, as in the launch film: headings tight and medium-heavy with strong negative tracking, running text at an easy 17px with almost none. Optical sizing is on, so large sizes get Inter's tighter display cut without a second typeface.

### Hierarchy
- **Display** (600, clamp(2.5rem, 1.1rem + 5.2vw, 5rem), 0.98, -0.04em): the hero headline only, capped near 20ch.
- **Headline** (600, clamp(2.125rem, 1.3rem + 3.2vw, 3.75rem), 1.02, -0.038em): one per section.
- **Title** (600, clamp(1.5rem, 1.32rem + 0.6vw, 1.875rem), 1.08, -0.03em): card headings and install step titles.
- **Lead** (400, clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem), 1.45, -0.012em): the paragraph under a headline; at 600 with -0.02em it is the question row in the FAQ.
- **Body** (400, 1.0625rem, 1.52, -0.006em): running text, held to roughly 30 to 38rem. At 600 it is the small heading above a point in a list.
- **Small** (400, 0.9375rem, 1.45): fact lines, spec tables, footer, captions. Tabular numerals where figures line up.
- **Label** (550, 0.875rem to 1.0625rem by button size, -0.012em): pill buttons. Small round controls and hints use 500 at 0.8125rem.
- **Mono** (400 to 500, 0.8125rem in the command line, 0.88em inline): Terminal commands, file paths, the checksum, and shortcut chips in running text.

Headings balance their lines; paragraphs and list items use pretty wrapping. Sentence case throughout, including buttons and navigation. The wordmark is the lowercase word with a full stop, 600 at -0.04em.

### Named Rules
**The One Family Rule.** Inter is the only text face. Hierarchy comes from size, weight (400, 500, 550, 600) and tracking, never from a second display face.

**The Mono Names Things Rule.** Mono is for things the visitor will type or look for on disk: a command, a path, a file name, a key. It is never a label style, a heading style or decoration.

## Layout

A single centred shell (max-width 77rem, gutters clamp(1.25rem, 0.5rem + 3vw, 2.5rem)) holds every section below the hero. The hero is full bleed, at least 38rem tall and at most 58rem, and reserves the height of the open notch above its content so the recording never covers the headline.

Sections are separated by generous top padding that steps with the viewport: 6rem, then 8rem from 40rem wide, then 10rem from 64rem. A section that directly continues the one above it sits much closer (1.5 to 2.5rem). Inside a section, a headline is followed by a lead at 1.25rem and the section's content at 3 to 4rem.

Three compositions repeat:
- **Centred stack**: headline and lead centred in a 44 to 46rem column (features, FAQ, privacy, closing).
- **Split**: two columns, 5fr and 7fr, with a 3.5rem gap, text on the left and proof or steps on the right; it collapses to one column below 64rem. The install text column is sticky beside its steps on wide screens.
- **Card grid**: twelve columns with a 1rem gap (1.25rem from 40rem). Cards span 12 on phones, 6 from 48rem, and 8/4, 4/4/4, 12 and 5/7 from 64rem, with one tall card spanning two rows. Card sizes vary on purpose; no row repeats the one above it.

Cards pad their text 1.75rem (2.25rem from 40rem). Footage in a card takes no padding on the edge it hangs from: a notch recording touches the card's top edge, the dock recording its right edge.

Breakpoints are Tailwind's defaults: 40rem, 48rem, 64rem, 80rem. Below 48rem the hero drops its menu-bar row and the notch scales to the viewport width less 1rem; from 48rem up the notch is shown at its real size (42rem) wherever the menu-bar row fits beside it. On a window shorter than 42rem the hero's app icon gives its room to the download button. Anchored sections stop 5.5rem below the top so they clear the notch bar.

## Elevation & Depth

Flat. Depth comes from tone and from attachment: black on wallpaper, wallpaper on paper, and shapes that hang from an edge instead of floating over it. Cards, panels, buttons, the notch bar and the film have no shadow and no border. Footage is clipped by its card, never framed.

### Shadow Vocabulary
- **Keycap, at rest** (`box-shadow: 0 0 0 1px rgb(10 10 10 / 0.07), 0 2px 0 1px rgb(10 10 10 / 0.05), 0 14px 22px -10px rgb(72 52 0 / 0.42), inset 0 -4px 0 rgb(10 10 10 / 0.06)`): the three large keys in the voice card. They are drawn as physical objects, with a lip and a warm cast shadow tuned to the butter wallpaper they sit on.
- **Keycap, pressed** (`box-shadow: 0 0 0 1px rgb(10 10 10 / 0.1), 0 1px 0 1px rgb(10 10 10 / 0.05), 0 4px 6px -4px rgb(72 52 0 / 0.4), inset 0 -1px 0 rgb(10 10 10 / 0.06)`, with a 4px downward shift): the same key, down.

### Named Rules
**The Hangs, Never Floats Rule.** A dark object is attached to an edge: the page top, a card top, a band top, a right edge, the page bottom. It gets a flat side where it attaches and no shadow. If something seems to need a shadow to separate it, change its tone or attach it.

**The Keycap Exception.** Shadows exist only on keycaps, because a key is the one thing on the page meant to look pressable in three dimensions. The keycap shadow is not an elevation level and is not applied to cards, buttons or menus.

## Shapes

Three shapes make the page.

**The notch.** A black shape flat on the side where it attaches and rounded on the side where it hangs (1.375rem by default), with two small ears (0.625rem) that curve outward where it meets the edge, as the real notch meets the screen. The same shape is used at three scales: the drop-down section bar (default radius), the privacy panel (2.25rem radius and 0.875rem ears on phones; 3.25rem and 1.5rem from 40rem), and the footer, which is the shape turned over so it rises from the bottom edge (2.25rem and 0.875rem; 2.75rem and 1.25rem from 40rem).

**The card.** Generously rounded rectangles: 2rem for cards and the film, 2.5rem for the closing sky panel. Cards clip their contents; nothing has a stroke.

**The pill and the circle.** Every control is fully round (999px): buttons at 2.25rem and 3.5rem tall (3rem on the film card on phones), and 2.25 to 2.5rem circles for icon-only controls, step numbers and the disclosure toggle. The two exceptions are objects, not controls: keycaps (0.875rem) and the Terminal command line (1.25rem).

Hairlines (1px, Line on paper, On-Notch White at 14 percent on black) divide rows in lists, steps, spec tables and the FAQ. The first row of a list on paper has no line above it. Icons are one family: rounded strokes on a 24-unit grid (1.75 wide; 2 for key symbols), solid only for play, pause and the GitHub mark, in the current text colour and sized in em.

## Components

### Buttons
Calm and unmistakable: one filled pill, no outline variant.
- **Shape:** fully round (999px), icon and text inline with a 0.6em gap, weight 550, never wrapping.
- **Primary (download):** Ink fill with Paper text on light surfaces; Paper fill with Ink text on Notch Black. Two sizes are in use: 3.5rem tall with 1.75rem side padding and 1.0625rem text (hero, install, closing), and 2.25rem with 1rem padding and 0.875rem text (menu-bar row, notch bar). Always led by the download icon.
- **Secondary (film):** over the sky, a Paper pill at 65 percent opacity that becomes solid Paper on hover, led by a small Ink circle holding a play icon. On the film card the same pill is solid Paper with a larger circle and a grey duration note; on phones it shrinks to a 3rem circle with the play icon alone, and the note moves to a centred caption under the card.
- **Quiet (text):** Ink text with no fill, 2.25rem tall, gaining an 8 percent Ink fill on hover (the menu-bar GitHub link).
- **Hover / Focus / Active:** fill changes over 160ms on cubic-bezier(0.22, 1, 0.36, 1); pressing scales the pill to 0.975. Focus is a 2px ring, 3px off the control, Ink on light and On-Notch White on black.

### Small round controls
Icon-only circles (2.25 to 2.5rem) and the copy button (2.25rem tall pill, 0.8125rem, weight 500). On paper they are Mist, turning Line on hover; on black they are On-Notch White at 14 percent, turning 24 percent, or bare On-Notch Grey icons that gain a 12 percent fill. Colour transitions take 150ms. The copy button swaps its icon for a tick and its word to "Copied" for two seconds.

### Cards / Containers
- **Corner Style:** 2rem; 2.5rem for the closing panel.
- **Background:** one wallpaper gradient (fuller tone at the top, pale at the bottom), the sky photograph, or Notch Black.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** none.
- **Internal Padding:** 1.75rem, 2.25rem from 40rem, on text. Footage sits flush to the edge it hangs from, with the text pushed to the opposite end of the card.
- **Text on wallpaper:** Title in Ink, body in Ink at 70 percent.

### Navigation
- **Over the hero (from 48rem):** a 4rem menu-bar row with the wordmark at the left and a small download pill at the right, the recorded notch between them. No bar on phones.
- **After the hero:** a notch drops from the top edge (500ms, cubic-bezier(0.16, 1, 0.3, 1)) once the page has scrolled about half a screen. It is 3.25rem tall and holds the wordmark, section links (0.875rem, weight 500, On-Notch Grey, On-Notch White when current or hovered), the recordings switch, the source link and a Paper download pill. Below 48rem the links fold into the notch itself: a menu button lengthens the notch downward to show them as 3rem rows.
- **Footer:** the notch shape rising from the bottom edge, with the wordmark, two short link columns in Small, and a hairline above the legal lines.

### Recordings
The signature component. Footage of the app with a transparent background, placed directly on a wallpaper so the notch appears to hang from that surface's edge. Each has a poster still and a spoken description. All of them answer to one pause switch, which follows the system's reduced-motion setting until the visitor chooses. The hero's recording opens when the pointer reaches it, or a moment after load, and a short hint beneath it ("Hover the notch", "Tap the notch" on touch) fades in while it rests.

### Snow
White flakes over the hero's sky, behind the notch and the words: six-armed crystals drawn as strokes, and soft dots further away. The page opens on a flurry that falls once, then a light snow carries on. It melts into the paper at the hero's foot because white on white cannot be seen. With reduced motion it hangs still.

### Running lines
Two full-bleed rows of large type (600, clamp(2.5rem, 1.2rem + 5vw, 5.75rem), -0.04em) in the calls band, one each way: what you say in Ink, led by a phone, and what Perch says back in Ink at 55 percent, led by voice bars. Every line in the second row is one the app really says. They belong to that band only.

### Keycaps
Square keys with a white-to-warm-grey face, the legend bottom left and the symbol top right, or a single large letter. They can be pressed with a pointer or the real keyboard, travelling 4px in 110ms. When the whole shortcut is down, all the keys turn Notch Black. In running text a shortcut is a small mono chip instead: the current text colour at 9 percent as its fill, 0.4em corners, symbols drawn as strokes.

### Command line
A Terminal command on Notch Black with 1.25rem corners: mono at 0.8125rem in On-Notch White, wrapping anywhere, with a copy button at its right end.

### Disclosures
Questions and optional detail unfold in place. A row between hairlines holds the question in Lead at 600 and a Mist circle with a plus that turns 45 degrees when open; the answer is Body in Ink 2. Height animates over 420ms on cubic-bezier(0.16, 1, 0.3, 1) where the browser supports it. Only one question is open at a time.

### Steps and fact lines
Numbered steps use a 2.25rem Ink circle with the number in Paper, a Title, and Body text, divided by hairlines. Short facts sit on one centred line in Small, separated by 3px dots at half opacity.

### Inline links
Underlined in the current colour at 35 percent, becoming full on hover; underline 0.07em thick, 0.22em below the baseline.

## Do's and Don'ts

### Do:
- **Do** attach every black shape to an edge and give it the notch's form: flat where it attaches, rounded where it hangs, with ears.
- **Do** show the product as a recording with a transparent background on a wallpaper, flush to the edge it hangs from, with a poster still and a spoken description.
- **Do** give each card one wallpaper, running top to bottom from the fuller tone to its pale partner.
- **Do** set headings in Inter 600 with tracking between -0.03em and -0.04em and line-height near 1, and running text at 1.0625rem with a measure under 40rem.
- **Do** make controls fully round, filled in Ink on light surfaces and Paper on Notch Black.
- **Do** divide lists, steps and tables with 1px hairlines and leave the first row on paper open.
- **Do** keep text at AA contrast: Ink 2 on paper, On-Notch Grey on black, Ink at 70 percent or more on wallpapers.
- **Do** keep the page still. Motion is a state change (110 to 160ms for presses and hovers, 420 to 500ms on cubic-bezier(0.16, 1, 0.3, 1) for things that unfold or drop), or it is footage, the hero's snow or the calls band's running lines, and those obey the pause switch and Reduce Motion.

### Don't:
- **Don't** use pure black for text or for a surface that is not a notch shape or a card standing in for one.
- **Don't** put a shadow or a border on a card, a panel, a button or the notch bar. Shadows belong to keycaps only.
- **Don't** draw the app's interface. No device mock-ups, no illustrated notch contents, no glow behind a dark hero.
- **Don't** use a pastel or the sky as a text, icon, border or button colour, or mix two pastels in one card.
- **Don't** use the agents' terracotta or indigo as page accents.
- **Don't** add a second typeface, or use mono for labels and headings.
- **Don't** give buttons outlines or square corners, and don't uppercase or letter-space labels.
- **Don't** animate layout on scroll or reveal sections as they enter; nothing on the page moves unless it is footage, the snow, the running lines or a response to the visitor.
