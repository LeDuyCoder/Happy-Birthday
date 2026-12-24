---
name: HappyBirthday
description: A personal, calm birthday greeting made for one person.
colors:
  forest: "#263B35"
  forest-soft: "#486158"
  ivory: "#F7F8F3"
  peach: "#E98770"
  sage: "#DCE6DF"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(2.5rem, 7vw, 5rem)"
    fontWeight: 500
    lineHeight: 1.08
  body:
    fontFamily: "Nunito Sans, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: "6px"
  md: "10px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
---

# Design System: HappyBirthday

## 1. Overview

**Creative North Star: "A quiet birthday card made just for you"**

The page follows the approved card mock: a full-bleed split opening with photo on the left and greeting on the right, a two-column memory, a paper letter resting over an envelope, a centered cake wish, and a deep forest closing. Keep typography, color, and spacing consistent while each scene changes composition.

Avoid sections that each use a different visual style, fussy or showy decoration, and anything that makes the birthday experience feel unserious.

**Key Characteristics:**
- One coherent style throughout.
- Two meaningful photo moments, not a gallery.
- Short copy with enough visual rhythm to feel thoughtfully composed.
- Soft celebratory accents used sparingly.
- Motion that respects reduced-motion preferences.

## 2. Colors

Use a near-white with a subtle green cast, deep forest text, and peach only for a few celebratory moments.

### Primary
- **Deep Forest** (#263B35): Main text, strong surfaces, and primary actions.
- **Soft Forest** (#486158): Secondary text and quiet supporting details.

### Secondary
- **Peach** (#E98770): A small emphasis for birthday details, highlights, and celebration feedback.

### Tertiary
- **Soft Sage** (#DCE6DF): Occasional quiet surface or photo-adjacent accent.

### Neutral
- **Green-Tinted Near-White** (#F7F8F3): Main page background.
- **White** (#FFFFFF): Letter or content surface where separation helps.

### Named Rules
**The One Voice Rule.** Keep every chapter within the same color, type, spacing, and motion language.

## 3. Typography

**Display Font:** Alegreya (with Georgia, serif fallback)
**Body Font:** Nunito Sans (with Arial, sans-serif fallback)

**Character:** Alegreya gives a personal message a soft literary note without making the page feel like a magazine. Nunito Sans keeps the reading experience clear and approachable.

### Hierarchy
- **Display** (500, `clamp(2.5rem, 7vw, 5rem)`, 1.08): Birthday greeting and closing line.
- **Headline** (500, `clamp(1.8rem, 4vw, 3rem)`, 1.2): Chapter messages and key moments.
- **Title** (600, `1.25rem`, 1.35): Short labels and smaller moments.
- **Body** (400, `1rem`, 1.65): Personal message; keep line length comfortable at roughly 65ch.
- **Label** (600, `0.8rem`, 1.4): Short functional hints and dates, in sentence case.

### Named Rules
**The Read-It-Aloud Rule.** Keep emotional copy in plain, natural Vietnamese and avoid decorative type treatments that make it harder to read.

## 4. Elevation

Keep the page mostly flat. Use background tone and generous spacing to separate sections; reserve a small, soft shadow for a physical letter or a single featured photograph when it adds useful depth.

### Shadow Vocabulary
- **Keepsake** (`0 4px 12px rgba(38, 59, 53, 0.10)`): Use sparingly on the letter surface or one featured image.

### Named Rules
**The Flat-By-Default Rule.** Surfaces stay flat at rest; do not add shadows for decoration alone.

## 5. Components

Components should feel quiet and familiar, with light rounding and clear touch targets.

### Buttons
- **Shape:** Lightly rounded (6px).
- **Primary:** Deep Forest with white text; 12px 20px padding.
- **Hover / Focus:** Subtle color shift; visible keyboard focus; no bounce or glow.
- **Secondary:** Text link or simple outlined action with the same type and color system.

### Cards / Containers
- **Corner Style:** 6px for small elements, 10px for the letter surface.
- **Background:** Main background or white; avoid layering multiple containers.
- **Shadow Strategy:** Follow the Keepsake shadow only where physical depth helps.
- **Internal Padding:** 16px to 24px, increasing for the letter.

### Navigation
- Keep navigation minimal and easy to use on touch screens. Use plain labels and consistent spacing; avoid decorative navigation chrome.

### Birthday Interaction
- Provide a clear, accessible action and a calm confirmation. Keep the interaction understandable without animation, and ensure reduced-motion mode still communicates its result.

### Story Scroll
- Use native page scrolling with occasional reveals and a restrained hero parallax.
- Change composition between chapters while keeping the same color, type, and spacing rules.
- Use two photos maximum; use type, tonal surfaces, and the candle interaction for the other moments.

## 6. Do's and Don'ts

### Do:
- **Do** use the same visual rules from the first section to the last.
- **Do** keep story copy concise and use no more than two photographs.
- **Do** reserve Peach (#E98770) for a few meaningful birthday accents.
- **Do** keep comfortable reading space and responsive type sizes.
- **Do** respect `prefers-reduced-motion` and make every interaction clear without motion.

### Don't:
- **Don't** make sections that each use a different visual style instead of one coherent identity.
- **Don't** add fussy, showy decoration or effects that make the birthday experience feel unserious.
- **Don't** turn the page into a long letter or a photo gallery.
- **Don't** repeat generic birthday cards or add decoration that competes with the personal message.
