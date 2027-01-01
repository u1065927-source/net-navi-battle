# Net Navi Battle — Build 32

A single-file, phone-first 3D NetNavi-style battle game. Original characters
built from Three.js primitives — no copied MegaMan art or assets.
No build step. `index.html` is the game; `manifest.webmanifest`, `sw.js` and
the icon PNGs make it installable (below).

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
  (Cannon, Sword, Wide Sword, Long Sword, Fire/Aqua/Elec/Wood Swords, Cust Sword, Step Sword, Bomb, Heal, Aegis) with a CUSTOM gauge that refills the hand. Elemental swords deal double damage on weakness (colour = element); holding Sword + Wide Sword + Long Sword and using one unleashes the Life Sword combo (200 dmg, 2x3 area).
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

Saves use Net Navi Battle's own isolated Firebase project `net-navi-battle`
(created 30 Dec 2026, Analytics off), fully separate from KidChat and every
other app, so changes here can't break them and vice versa:

- `netNaviBattle/players/<uid>` — anonymous-auth profile: name, Navi colour,
  wins, losses, matches, XP/level, mute setting, last played. Each player
  only ever writes their own profile, once per match (guarded by matchId, so
  rematches/disconnects can't double-count). Practice matches don't count.
- `netNaviBattle/matches/<matchId>` — one create-only record per online
  match, written by the host: both names, winner, timestamp, duration.

A `localStorage` mirror keeps everything working if Firebase is unreachable
or the rules deny access. The lobby shows the honest state:
**☁ Cloud saved** or **📱 Local only**.

Note: anonymous auth means a profile belongs to that phone/browser. Clearing
site data starts a fresh profile (local stats reset too).

## Firebase project (already set up)

- Project `net-navi-battle`, web app "Net Navi Battle Web", no Hosting.
- Authentication: Anonymous sign-in enabled.
- Realtime Database: europe-west1, locked mode, with `database.rules.json`
  in this folder published as the project's full rules (30 Dec 2026).
- The web config in `index.html` points at this project only. To change
  rules later, edit `database.rules.json`, paste it into Firebase console →
  net-navi-battle → Realtime Database → Rules, and Publish. No other app
  is affected.

## Graphics that match the phone (Build 3)

The game runs on the hardware each phone actually has:

- WebGL asks for the high-performance GPU; rendering resolution scales to
  the screen (up to 2.5× pixels on sharp phones, less on weaker ones).
- An FPS monitor watches real battle frame rate and steps quality
  (Eco → Balanced → High → Ultra: pixel ratio, particle counts, background
  effects) down if a phone struggles and up if it has headroom. Core count,
  memory, data-saver, low battery and reduced-motion only set the starting
  point — measured FPS decides. Rendering pauses while the tab/app is hidden.
- Lobby **GRAPHICS** setting: **Auto** (recommended), **Smooth** (battery /
  older phones) or **Sharp** (maximum resolution). Stored on the phone only,
  so Firebase saves/rules are untouched. The lobby and footer show the
  current tier and FPS.

## Install as an app

There is deliberately no install button in the game. Install it from the
browser: Android Chrome ⋮ menu → Install app (or Add to Home screen);
iPhone/iPad Safari Share → Add to Home Screen. Installed, it opens
full-screen from its own icon.

The service worker caches only the app shell (page, manifest, icons) so it
opens fast and the lobby/Practice shell works offline; the page itself is
network-first so new builds land straight away. Battles, Firebase saves and
CDN libraries are never cached and still need internet. Install prompts
only appear over HTTPS (GitHub Pages qualifies) and need a user tap.

## Deploying on GitHub Pages

Put `index.html`, `manifest.webmanifest`, `sw.js` and the four icon PNGs
(plus this README + `database.rules.json` for reference) in a repo, enable
Pages on the branch, and share the `https://u1065927-source.github.io/<repo>/`
link. Both phones just open the link, then optionally install it (above).
Three.js, PeerJS and Firebase load from CDNs, so the first load needs
internet; if a CDN fails the lobby says so plainly.

## Files

- `index.html` — the entire game (HTML/CSS/JS, no build step). Build 32: anatomical Navi rebuild — body geometry is sampled profile surfaces following real human curves (deltoid/bicep/forearm taper, quad/calf bulges, pelvis/waist/ribcage/trapezius torso, skull/jaw head) with armour as curved shells hugging the body, anatomical hip/knee/ankle/shoulder/elbow/wrist pivots with joint balls, natural contrapposto A-pose stance, breathing chest and weight shift; no cylinder/box limbs. Build 31: mature
  detailed Navi rebuild — heroic adult proportions, sharper face with intense
  eyes, brushed-metal PBR-feel armour (canvas colour + roughness maps,
  panel lines/vents/rivets/weathering/decals) over a carbon-fibre bodysuit,
  layered plates, joint pistons, thruster backpack, segmented cannon,
  deeper desaturated palette, tattered tech-ribbon; detail/outlines/texture
  size scale with graphics tier. Build 30: NAVI LOOKS
  preview is a live 3D turntable of the actual battle model (same
  builder, current colour + parts, drag to spin, auto-rotates,
  pauses off-screen/in battle/hidden tab; sprite overlays removed,
  anime art stays on the PET screen). Build 29: battle Navi style pass from
  Anthony's reference examples — slim near-black navy bodysuit with bold
  colour-blocked armour over it (chosen colour + gold/white accents),
  chunky tall boots and forearm guards/gloves, slim suit limbs with
  light leg stripes, big circular ear covers, chest emblem disc, clean
  cel shading with busy panel-line textures toned down to subtle seams;
  Blade Fins/Winged/Swift read as elegant curved gold blades. Build 28:
  short, stubby PET (360x595 shell like the Advanced PET photo — screen
  in the upper half, red JACK IN core close below it, broad rounded
  bottom wrapping tight underneath, no empty shell). The whole PET
  animates in, holds, then zooms into its screen (73% of shell width,
  framed by shell + gold trim) until the semi-futuristic holo display
  is almost full-screen; PET button zooms back out, tap skips the
  intro, reduced motion goes straight to zoomed. Shell colour follows
  the chosen Navi colour; holo panels sit below the device.
  Battle Navi rebuilt smoother and rounder
  (lathe torso, capsule limbs, rounded helmet with gold crest fin,
  anime face with glowing eyes, red core in gold ring, chunky cannon);
  all Looks variants and animations preserved, segment counts follow
  the graphics tier.
- `navi.webp` — anime Navi portrait shown on the PET screen (original,
  generated for this game; cached in the app shell).
- `manifest.webmanifest` + `icon-192.png`, `icon-512.png`,
  `icon-maskable-512.png`, `apple-touch-icon.png` — installable-app identity
  (original geometric emblem, generated for this game).
- `sw.js` — service worker: versioned app-shell cache, network-first page.
- `database.rules.json` — the project's full RTDB rules (see above).
- `README.md` — this file.

## Auto-updates

Installed copies check `version.json` (never cached) on open, resume and
every minute. A newer build reloads automatically in the lobby — no
reinstalling. Mid-battle, the update waits until the battle ends. Bump
`CURRENT_BUILD` in `index.html`, `version.json` and the service-worker
cache name together for every release.


Navi Customizer: place shaped programs on a 5x5 grid (solid programs avoid the command line, plus programs must touch it); builds save on-device and apply in battle.
