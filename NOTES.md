## Week 8 - Day 5: Rendering & Re-rendering Behaviour (Render Detective)

### What I Built
A **Contacts** dashboard (Render Detective) demonstrating render behaviour:
- **Search** by name (case-insensitive)
- **Favorites only** toggle
- **Save / unsave** (immutable update)
- **Dark mode** (theme) toggle
- **Empty state** when no results match
- Console logs reveal which components re-render

### Structure
- `src/data/contacts.js` — starting data
- `src/components/day5/ContactCard.jsx` — `memo`-wrapped row
- `src/components/day5/ContactList.jsx` — renders cards with stable `key={id}`
- `src/pages/Day5Page.jsx` — owns state, uses `useMemo` + `useCallback`

### Self-Check Answers

1. **What does React calculate during render?**
   It calls component functions and evaluates their JSX to determine what the UI should look like.

2. **What happens during commit? Must every render change the DOM?**
   React applies only the necessary changes to the real DOM. A render can result in **zero** DOM changes if the output is identical.

3. **Name three re-render paths (after mount).**
   Own state change · Parent re-render · Consumed context value change.

4. **Why does changing `ref.current` not update a visible count?**
   Refs persist values between renders but do **not** request a re-render — no commit, no UI update.

5. **Why does a child normally render when its parent renders?**
   React evaluates the entire subtree to make sure every component reflects the latest props/state.

6. **How does moving a counter's state into `Counter` reduce work?**
   Only `Counter` re-renders on click; the parent and unrelated siblings are skipped.

7. **What happens when a component's key changes?**
   React unmounts the old instance and mounts a new one — state resets.

8. **Why can index keys cause problems in reordered lists?**
   Indexes no longer point to the same item after insert/remove/reorder — React mixes identities and internal state.

9. **Why does `Object.is({}, {})` return `false`?**
   Each `{}` creates a new object reference — referential equality fails.

10. **What does `memo` do, and when can it fail to skip a render?**
    `memo` skips a re-render when props are shallowly equal. It **fails** when:
    - The child’s own state changes
    - A context it consumes changes
    - A parent passes a new reference (e.g. a new object/function) as a prop

11. **Main difference between `useMemo` and `useCallback`?**
    `useMemo` caches a **calculated value**. `useCallback` caches a **function identity**.

12. **Does installing React 19 automatically enable React Compiler?**
    No. React Compiler is a separate build-time tool that must be installed and configured.

13. **Which tool should you use before spending time on optimization?**
    **React DevTools Profiler** — measure the actual interaction and compare timings.

14. **Why can unchanged `ContactCard` objects skip a render in Render Detective?**
    Only the toggled contact receives a new object (via spread), and `toggleFavorite` is wrapped in `useCallback` with `[]` deps — so other cards’ `props` are referentially unchanged and `memo` skips them.

### Observed in the Console
- **Theme toggle** → `App rendered`, `ContactList rendered`, but **no** new `ContactCard` logs
- **Search** → `App rendered`, visible list changes
- **Save a favorite** → only that contact’s `ContactCard` logs
- **Favorites only on** → filtered list re-renders
- **StrictMode** in development → some logs appear twice (expected)