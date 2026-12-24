# Design system — Doraemon Birthday Story

## Product idea
Four connected full-screen scenes tell a small birthday story. Doraemon is an expressive, layered SVG character; the visitor scrolls to move through the story, then opens the letter, blows out candles and opens a present.

## Visual identity
- Doraemon blue `#009FE3`, sky `#DDF4FF`, cloud white `#FFFFFF`, bell yellow `#FFD85C`, soft red `#FF6B75`, midnight `#13244A`.
- Fredoka for friendly display/UI labels; Nunito Sans for Vietnamese body copy; Georgia for gentle editorial headings; Kalam for handwritten notes.
- Scene atmospheres: open pastel sky, warm paper and coral, midnight blue, then a bright magical gift ending.
- Illustration and objects are built as simple consistent SVG/CSS artwork rather than remote stock photos.

## Motion and interaction
- Native scrolling with `scroll-snap-type: y proximity`; no wheel interception or scroll hijack.
- GSAP ScrollTrigger updates scene navigation and adds restrained scrubbed cloud/character movement. Native scroll remains available in both directions.
- Doraemon's body and arm are separate animated SVG groups. Props use CSS state transitions. All controls are real buttons and keyboard accessible.
- Music tries to start on load, then calls `play()` directly on the first captured pointer, touch-start, key, or wheel input so mobile playback begins inside the user gesture; no music button or playback prompt is shown.
- Reduced-motion preferences remove looping motion and snapping.

## Responsive rules
- Mobile is vertically recomposed; character decoration moves behind the message, cake and gift remain touch-sized.
- Scenes use `min-height: 100svh`; the letter paper may scroll internally if copy grows.
- Keep the four scene sequence and progress control consistent at every width.

## Content and assets
Edit `src/config/birthday.ts` to personalize the recipient, sender, letter, candle count and gift message. Existing project photos are retained but not used in this Doraemon illustration direction.

## Final gift chapter
- The closing scene uses a soft sky and ivory atmosphere with a coral headline accent and a small Doraemon illustration beside the message.
- Keep the gift as the central touch target. Opening it reveals the existing three rewards as individual keepsake cards with circular artwork, followed by the closing message and replay action.
- The global scene dots are replaced in the final chapter by a compact `04 / 04` progress line and the closing signature in the footer.
- Doraemon morphs only between the opening and letter chapters; the cake-to-gift transition keeps each scene's own character pose and position.
- On mobile, the cake-scene Doraemon is enlarged and aligned beside the cake body near plate height.
- On short screens, the gift scene may scroll vertically after opening so rewards stay readable. Keep the footer in normal scene flow and preserve iOS safe-area padding.
- Keep the gift chapter out of the scroll flow and disable its progress link until the birthday candles have been blown; refresh scene tracking when it becomes available.
- Snow remains a low contrast site-wide Christmas detail; avoid adding more ambient decoration to the final scene.
