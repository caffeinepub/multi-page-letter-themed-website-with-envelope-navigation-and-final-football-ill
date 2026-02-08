# Specification

## Summary
**Goal:** Build a 4-page, frontend-only letter-themed website with envelope-based navigation, two written letters, and a final football illustration page.

**Planned changes:**
- Create client-side routing for 4 pages: Home, Letter 1, Letter 2, Final illustration.
- Implement Home page with the exact fraktur-style title text, two red sealed envelope visuals labeled “letter 1” and “letter 2”, and the note “(pick letter 1 first)”, with envelope clicks navigating to the respective pages.
- Implement Letter 1 page with an embedded readable copperplate-calligraphy-style cursive font, paper-texture background, the provided letter text exactly, and a “go back for second letter” button that returns to Home.
- Implement Letter 2 page with the same letter styling (font + paper background), the provided letter text exactly, and a button navigating to the Final illustration page.
- Implement Final illustration page with white background, a repeating hearts+soccer-balls pattern, a centered illustration matching the described scene, and the exact text “forever😃😝” beneath.
- Apply a consistent romantic handwritten-letters aesthetic across pages (warm paper tones, subtle shadows, stationery-like spacing; avoid blue/purple as primary colors).
- Add and use required static image assets under `frontend/public/assets/generated` (no backend image fetching).

**User-visible outcome:** Users can open the Home page, click either envelope to read Letter 1 or Letter 2, navigate between pages via buttons/links, and reach a final page with a patterned background, a centered football-themed illustration, and the “forever😃😝” text.
