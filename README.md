# Net Navi Battle — Build 1

A single-file, phone-first 3D NetNavi-style battle game. Original characters
built from Three.js primitives — no copied MegaMan art or assets.
No build step: `index.html` is the whole game.

## How battles work (PeerJS, no game server)

- One player taps **Create Room** and gets a 6-character code.
- The other player opens the same page on their phone, enters the code, taps
  **Join Room**.
- The two phones connect directly with a PeerJS WebRTC data channel. The host
  is authoritative: the guest sends inputs, the host runs the battle and
  broadcasts state about 20 times a second; the guest renders it smoothly.
- **Practice vs CPU** works solo with no connection.
- Battle: each Navi owns a 3×3 side of a 6×3 panel arena. Move to dodge,
  Buster shots, hold-to-charge heavy shot, Shield, and a 3-chip hand
  (Cannon, Sword, Bomb, Heal, Aegis) with a CUSTOM gauge that refills the hand.
- Touch controls on phones; keyboard on desktop (WASD/arrows, J buster,
  K shield, hold L charge, 1–3 chips, R redraw, M mute).

### PeerJS limitations to know

- PeerJS's free public broker only introduces the two phones; the battle
  traffic itself is phone-to-phone. If that broker is down, rooms can't be
  created/joined (Practice still works).
- Some strict networks (certain mobile carriers, work/school Wi-Fi, CGNAT)
  can block direct WebRTC. If joining hangs, try both phones on home Wi-Fi,
  or one on Wi-Fi and one on mobile data. There is no TURN relay server in
  this build.
- The host phone must keep the game open — if the host closes it, the battle
  ends. Room codes are single-use per session; create a fresh room each time.

## Saves (Firebase + local fallback)

Saves use Anthony's existing Firebase project `kidchat-fc8ea`, in a separate
Realtime Database node so nothing touches the other apps' data:

- `netNaviBattle/players/<uid>` — anonymous-auth profile: name, Navi colour,
  wins, losses, matches, XP/level, mute setting, last played. Each player
  only ever writes their own profile, once per match (guarded by matchId, so
  rematches/disconnects can't double-count). Practice matches don't count.
- `netNaviBattle/matches/<matchId>` — one create-only record per online
  match, written by the host: both names, winner, timestamp, duration.

A `localStorage` mirror keeps everything working if Firebase is unreachable
or the rules below haven't been merged yet. The lobby shows the honest state:
**☁ Cloud saved** or **📱 Local only**.

Note: anonymous auth means a profile belongs to that phone/browser. Clearing
site data starts a fresh profile (local stats reset too).

## One-time Firebase console step (Anthony)

Until this is done the game still plays fine, but saves stay **Local only**.

1. Firebase console → project **kidchat-fc8ea** → **Authentication** →
   Sign-in method: make sure **Anonymous** is enabled (it already is if
   KidChat/SparkleBrush sync works).
2. **Realtime Database → Rules**: merge in the `netNaviBattle` node from
   `database.rules.json` in this folder — copy just that node in as a sibling
   of the existing apps' nodes. **Do not replace the whole rules file**, or
   the other apps will break. Then **Publish**.
3. Open the game: the lobby should flip to **☁ Cloud saved**.

The rules are authenticated-only: a player can read/write only their own
profile (with basic field validation), and match records are create-only —
nobody can overwrite, delete, list or read them back through the client.

## Deploying on GitHub Pages

Put `index.html` (and this README + `database.rules.json` for reference) in a
repo, enable Pages on the branch, and share the
`https://u1065927-source.github.io/<repo>/` link. Both phones just open the
link — nothing to install. Three.js, PeerJS and Firebase load from CDNs, so
the first load needs internet; if a CDN fails the lobby says so plainly.

## Files

- `index.html` — the entire game (HTML/CSS/JS, no build step).
- `database.rules.json` — merge-ready RTDB rules snippet (see above).
- `README.md` — this file.
