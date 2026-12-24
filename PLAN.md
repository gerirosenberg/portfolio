# Build plan: trail timeline

The experience section of the site as an elevation profile with a small hiker who walks to each role.

Design reference: the "Trail Progress Sketches" canvas (https://claude.ai/artifact/BUkevE5YHm8VaT3utXug6p).

- **A**: elevation profile timeline (interactive)
- **B**: mobile progress strip
- **C**: hiker poses
- **D**: which way the figure faces
- **E**: cartoon head

Source art is in `design/figure/`.

## How we work

Geri writes the code. Claude directs and reviews.

1. **Claude sets up the step:** the goal, the artboard and files to look at, a suggested approach, the browser or React features involved, and a "done when" checklist.
2. **Geri builds it.** Claude answers questions with explanations or small examples, not finished code.
3. **Claude reviews it.** VS Code runs ESLint on each file when it's saved. Before asking for a review, run `npm run check`. It type-checks and builds the whole project, then serves the built site to look at.

Any step can be handed to Claude by saying "just write this one." Chores that aren't real coding (git, settings, GitHub Pages) can go to Claude after asking.

Use plain CSS transitions and React state. No animation library.

## Time estimates

Hours are focused coding time for Geri, including one review round with Claude. They assume the stack Geri already uses (React 19, TypeScript, Tailwind 4, SVG). Writing the role descriptions is listed separately, because it's writing, not coding.

| Part | Steps | Hours |
|---|---|---|
| 1. Elements, without interactivity | 1–9 | 19–28 |
| 2. Interactivity | 10–17 | 10.5–16.5 |
| 3. Final checks, fixes and launch | 18–19 | 3.5–6 |
| **Total** | | **about 33–51** |
| Writing: role lines and outcomes to replace `[placeholders]` | | 2–4 |

At about 10 hours a week, that's roughly 3½–5 weeks. Full time, it's about 1–1½ weeks.

## Part 1: Elements, without interactivity

- [ ] **1. Working build and first commit** · *0.5 h*
  - Add `src/vite-env.d.ts` with `/// <reference types="vite/client" />`, so TypeScript accepts the CSS import.
  - Run `npm run check` and open the preview.
  - Check `git status` for anything that shouldn't be public, then commit. Nothing is deployed until step 19.
  - *Done when:* `npm run check` passes, the placeholder page shows in the preview, and the scaffold is committed.
- [ ] **2. Layout shell:** header (2px rule), green gradient divider, bark-brown footer. · *2–3 h*
  - *Reference:* A (top and bottom), `design/E.dc.html`.
  - *Done when:* it matches A at desktop and phone widths.
- [ ] **3. `Head` component:** convert `design/figure/head-simple.svg` with a `mirrored` option. Keep `head-detailed.svg` as a variant for the About page. · *1–1.5 h*
  - *Reference:* E.
  - *Done when:* it renders like E and flips so the brim points the way the figure walks.
- [ ] **4. `Hiker` component:** one SVG on a 44×64 grid. · *3–4 h*
  - Props: `pose` (`walk` | `stand` | `run` | `summit`) and `facing` (`left` | `right` | `front`).
  - The pack sits on the back for left and right, and centered for front.
  - *Reference:* C, D, `design/figure/hiker.svg`.
  - *Done when:* all poses in C and D render correctly.
- [ ] **5. Elevation data script:** `scripts/gpx-to-profile.mjs` reads `track.gpx` and writes `src/data/profile.json`. · *2–3 h*
  - Work out distance between points, smooth over about 0.12 mi, and reduce to about 192 points.
  - Place "now" at mile 37, so the left 900px covers miles 0–37 and the rest covers 37–55.
  - Output distance and elevation only, with no coordinates or times.
  - *Done when:* the JSON reproduces A's profile. Commit the JSON, not the GPX.
- [ ] **6. Role data:** `src/data/roles.ts`, one entry per role plus "Next." · *1–2 h*
  - Fields: dates, organization, title, description lines, tech tags, position on the profile.
  - Use only facts from CLAUDE.md, and keep `[placeholders]` where details are missing.
  - *Done when:* TypeScript is satisfied and nothing is invented.
- [ ] **7. Elevation profile, still:** · *4–6 h, the biggest step in Part 1*
  - shaded areas, with the solid line behind the figure and dashed ahead
  - the American Forests band, the "now" line and the Next Climb label
  - year labels, role markers, and the figure standing at "now"
  - Put the figure inside the same SVG as the profile so both scale together.
  - *Reference:* A.
  - *Done when:* it matches A and scales cleanly as the window narrows.
- [ ] **8. Role list, still:** rows as `<button>`s with `aria-expanded`, and American Forests open by default. · *2–3 h*
  - *Reference:* the list in A.
  - *Done when:* it works with only a keyboard or a screen reader, and matches A.
- [ ] **9. Mobile layout:** below a set screen width, show the strip and compact rows, ending in the summit card and the "Next" row. · *3–4 h*
  - *Reference:* B.
  - *Done when:* it matches B at 390px wide.

## Part 2: Interactivity

- [ ] **10. Shared selection:** one piece of state (default `af`) shared by the profile markers and the list rows. Left and right arrow keys move between roles. · *1–2 h*
- [ ] **11. Moving the figure:** animate the figure to the selected role with a CSS `transform` transition. The solid line grows and shrinks with it. · *2–3 h*
- [ ] **12. Facing direction:** compare the previous role with the new one. A later role faces right and an earlier one faces left. Flipping the whole figure mirrors the head too. · *1 h*
- [ ] **13. Pose changes:** · *2–3 h, the trickiest timing in Part 2*
  - `walk` while moving to the next or previous role
  - `run` when jumping two or more roles
  - `stand` (front-facing, centered pack) on arrival, timed with `transitionend`
  - `summit` at the Next marker
- [ ] **14. Opening and closing details:** animate the row height with CSS, without layout jumps. · *1.5–2 h*
- [ ] **15. Reduced motion:** when the device asks for reduced motion (`prefers-reduced-motion`), position, pose and details change instantly. Handle this in both CSS and React. · *1 h*
- [ ] **16. Mobile interactivity:** tapping a row moves the strip figure and opens that row. Reuse the same selection state. · *1–2 h*
- [ ] **17. Links to roles (optional):** keep the web address in sync with the selected role, such as `#role-af`, so a role can be linked to directly. · *1–1.5 h*

## Part 3: Final checks and launch

- [ ] **18.** Test at phone, tablet and desktop widths, with only a keyboard, with a screen reader, with reduced motion on, and in print preview. Fix what turns up. · *3–5 h*
- [ ] **19. Launch on GitHub Pages** · *0.5–1 h*
  - Set GitHub Pages to deploy with GitHub Actions (repo Settings → Pages → Source).
  - Make sure the deploy workflow runs on pushes to `main`, if it was switched to manual while building.
  - Push and watch the run in the Actions tab.
  - *Done when:* the site is live at https://gerirosenberg.github.io/portfolio/.

## Open decisions

- Should the figure turn to face forward (`stand`) when it stops at a role? The plan assumes yes.
- Should the Next marker use the `summit` pose? The plan assumes yes.
- The two American Forests titles share one stop for now. To split them, decide which accomplishments go under each title.
- The profile isn't to scale: the section after "now" is squeezed horizontally. Any caption on the site should say "Sedona Canyons 125 elevation profile," not that it's to scale.
