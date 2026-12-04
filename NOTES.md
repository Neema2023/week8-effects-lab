## Week 8 - Day 2: useEffect Cleanup & Dependency Arrays

### The Four Bugs We Fixed

#### 1. Interval Leak
**Broken:** `setInterval` without a cleanup → runs forever, even after the component unmounts.
**Fixed:** Return `() => clearInterval(id)` → timer stops on unmount.
**How to see it:** Click "Hide" on the Broken clock — the console still shows ticks. Click "Hide" on Fixed — it shows "🛑 Interval cleared".

#### 2. Race Condition
**Broken:** Old `fetch` calls still resolve after the user changed inputs, overwriting newer results.
**Fixed:** Use an `ignore` flag (or `AbortController`) → stale fetches are discarded.
**How to see it:** Click "User 2" then "User 5" rapidly — Broken shows User 2 momentarily, Fixed shows the correct user.

#### 3. Event Listener Leak
**Broken:** `window.addEventListener('resize', ...)` without cleanup → listeners pile up on every mount.
**Fixed:** `window.removeEventListener(...)` in cleanup.
**How to see it:** Toggle hide/show the Broken widget 3 times, then resize — you'll see 3 log lines per resize. Fixed shows 1.

#### 4. Stale Closure
**Broken:** `useEffect(..., [])` captures the initial `count = 0` forever.
**Fixed:** Include `[count]` so the effect re-runs with the current value.
**How to see it:** Click +1 in Broken — console still logs 0. Click +1 in Fixed — logs the new count.

### Two ways to prevent race conditions
1. **Ignore flag** — boolean flipped in cleanup:
   ```js
   let ignore = false;
   fetch(url).then(data => { if (!ignore) setData(data) });
   return () => { ignore = true; };