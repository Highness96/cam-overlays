# cam-overlays — Big Timmy

Black & gold, fully transparent OBS overlays for a live cam stream. Nothing blocks the cam — thin glass panels only where text sits, so Michael is shown as much as possible.

## Files

| File | What it is | OBS Browser Source size |
|---|---|---|
| `overlay.html` | **Full scene, one source** — goal bar, Tip Rush meter, numbers-only timer, latest tipper, Next Goal reveal, shout-out ticker. 1920×1080. | 1920 × 1080 |
| `goal.html` | Slim tip goal bar. Goal: "Get Naked For 5 Mins!" — 500 tk (edit `GOAL_TARGET` / `GOAL_TITLE` at the top). | 1920 × 120 |
| `tipmenu.html` | Slim glass tip menu, right edge. 10 Shoutout / 25 Song Request / 50 Flash / 100 Goal Boost — edit `MENU_ITEMS` at the top. | 340 × 400 |
| `tip.html` | Tip alert pill — hidden until a tip lands. | 1920 × 300 |
| `chat.html` | Floating chat lines, bottom-left, fade out after 30s. | 400 × 420 |
| `wheel.html` | Tip Wheel, 45 tk a spin, compact 520px (was 900px). Sounds in `audio/` are untouched. | 560 × 560 |
| `timer.html` | Numbers-only stream timer, gold digits, no box. Click to pause. `?mode=down&m=5` for a 5-min countdown. | 400 × 120 |
| `ticker.html` | Bottom shout-out ticker. | 1920 × 40 |
| `bio.html` | Chaturbate profile bio (preview + paste-ready section). | — |
| `audio/` | `tip.wav`, `spin.wav`, `win.wav` — unchanged. | — |

## How tips reach the overlays

All overlays listen for the same events, so one tip updates everything at once:

- `postMessage({type: "tip", user: "Name", amount: 100})`
- or `BroadcastChannel("cb-overlays")` with the same message
- Chat: `postMessage({type: "chat", user: "Name", message: "hi"})`

Your Chaturbate Apps & Bots / tip bot sends those events. In OBS, add each file as a Browser Source and tick "Shutdown source when not visible" off, so timers keep running.

## OBS URLs (paste as Browser Source URL)

GitHub Pages (enable Pages in repo Settings → Pages → Deploy from main branch, root):
- https://highness96.github.io/cam-overlays/overlay.html
- https://highness96.github.io/cam-overlays/goal.html
- https://highness96.github.io/cam-overlays/tipmenu.html
- https://highness96.github.io/cam-overlays/tip.html
- https://highness96.github.io/cam-overlays/chat.html
- https://highness96.github.io/cam-overlays/wheel.html
- https://highness96.github.io/cam-overlays/timer.html
- https://highness96.github.io/cam-overlays/ticker.html

Raw (works in OBS without Pages):
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/overlay.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/goal.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/tipmenu.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/tip.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/chat.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/wheel.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/timer.html
- https://raw.githubusercontent.com/Highness96/cam-overlays/main/ticker.html

## What changed in this upgrade

- Old purple/cyan theme → black & gold, matching the Chaturbate Room Kit.
- Big solid boxes → fully transparent backgrounds, thin frosted-glass panels only behind text.
- Goal bar slimmed, tip menu narrowed 450px → 300px, wheel shrunk 900px → 520px.
- Tip menu and wheel prizes are now generic and editable (no explicit acts in the code — edit the labels to your own).
- Added `overlay.html` (full scene in one source), `timer.html`, `ticker.html`, `bio.html`.
- All overlays now also listen on BroadcastChannel `cb-overlays`, so one tip event updates goal, tip alert, menu flash, rush meter, ticker, and wheel together.
