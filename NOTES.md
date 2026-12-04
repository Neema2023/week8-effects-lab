## Week 8 - Day 3: Custom Hooks Toolkit

### What I Built
Eight reusable custom hooks in `src/hooks/`:

1. **`useToggle`** — boolean state with a toggle function.
2. **`useLocalStorage`** — persistent state backed by `localStorage` (with JSON serialization).
3. **`useDebounce`** — delays a value until the user stops typing.
4. **`useWindowSize`** — tracks the viewport with a resize listener.
5. **`useOnlineStatus`** — subscribes to online/offline events via `useSyncExternalStore`.
6. **`useDocumentTitle`** — sets the browser tab title.
7. **`useKeyPress`** — detects whether a key is currently held.
8. **`useClickOutside`** — fires a callback when clicking outside a ref'd element.

Each hook lives in its own file in `src/hooks/`, with a named export.

### Self-Check Answers

1. **What is a custom Hook vs a component?**
   A custom Hook is a function that starts with `use` and reuses stateful logic; a component returns JSX to describe the UI.

2. **Why does the name start with `use`?**
   React's convention — it enables lint rules and human readers to recognise that Hooks must follow the Rules of Hooks (called at the top level, not inside conditions).

3. **Can you call `useToggle` inside a click handler?**
   No. Hooks must be called at the top level of a component or another custom Hook — not inside events, loops, or conditions.

4. **Do two components calling `useToggle()` share state?**
   No. Each component call owns its own `useState` instance — only the *logic* is shared.

5. **When is a normal helper better?**
   When the function only performs a pure calculation and does not need state or effects.

6. **Why `JSON.stringify` / `JSON.parse` in `useLocalStorage`?**
   `localStorage` only stores strings. `stringify` turns arrays/objects/booleans into a JSON string; `parse` turns the string back into the original value.

7. **Why does `useDebounce` return cleanup?**
   To `clearTimeout` on the previous value when a new one arrives — otherwise an older timer could overwrite a newer value.

8. **What happens when the window is resized in `useWindowSize`?**
   The `resize` event fires, `update()` runs, state updates, and the component re-renders with the new width/height.

9. **Why does `useOnlineStatus` use a subscription?**
   `navigator.onLine` is outside React. `useSyncExternalStore` subscribes to browser `online`/`offline` events and gives React a snapshot when it changes.

10. **Purpose of `[title]` in `useDocumentTitle`?**
    It re-runs the effect whenever `title` changes, updating `document.title`.

11. **What should `useKeyPress` do when a key is released?**
    Set `pressed` to `false` via the `keyup` handler (and `blur` to avoid stuck keys when the tab loses focus).

12. **How does `useClickOutside` know a click is outside?**
    `!node.contains(event.target)` — the ref'd element does not contain the click target.

13. **Good reason to return an object instead of an array?**
    When there are several named values/functions and order shouldn't matter (`{ width, height }`).

14. **Why does hook logic reuse not share state?**
    Each hook call is its own React state instance; the shared code is the *behaviour*, not the *data*.