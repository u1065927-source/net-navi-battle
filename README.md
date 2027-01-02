# Net Navi Battle — Build 64

A single-file, phone-first 3D NetNavi-style battle game. Original characters
built from Three.js primitives — no copied MegaMan art or assets.
No build step. `index.html` is the game; `manifest.webmanifest`, `sw.js` and
the icon PNGs make it installable (below).

## Build 64 — ShadowMan's red back weapons are the weapons

- Anthony correction: no added blades at all. The big red things
  already on ShadowMan's back ARE his weapons. The right-hand one
  (Scarf_R-weighted triangles of the body mesh) is split at runtime
  into its own skinned mesh sharing the skeleton: at idle it sits
  exactly where modelled on his back; a sword chip draws it into
  his right hand, swings, and returns it to the exact back spot.
  The other red weapon stays on his back throughout. The built-in
  muramasa mesh stays hidden; Build 62/63 added blades removed.
- ShadowMan card regenerated from the idle preview (red weapons
  on his back, no added swords).

## Build 63 — ShadowMan's original red Muramasa, odd presets polished

- ShadowMan: both back blades are now his ORIGINAL red Muramasa
  swords — actual geometry + sword texture extracted at runtime
  from `shadowman.glb` (the wrist-weighted katana of the muramasa
  mesh), tinted red, crossed sheathed on his back, hands empty.
  A sword chip draws ONE with his right hand; the blade stays red,
  chip colour is only a glow over it during the swing. It draws
  like a real sword instead of growing out of his hand.
- Odd-preset polish (full 38-preset re-audit): Lan's bones
  (`Left shoulder_09`/`arm_010`/`leg_00`) never matched the
  re-pose patterns, so he stayed T-pose — fixed. `hand` matched
  Hand mesh nodes ahead of wrist bones, misaligning later
  skeletons in multi-character files — wrist only now. Sideways
  sign is taken against each skeleton's own pelvis (multi-char
  files offset skeletons in X), fixing Colonel/X/Zero mirrored
  arms and profile statues. Every skeleton's torso is uprighted
  (paired one pelvis + one neck per skeleton). Clavicles droop
  so shoulder pads angle down; Aeolus wing units droop too.
- Colour: source textures baked with saturation/contrast (washed
  pale under ACES); armour materials vivid not washed; mix/shell
  suit + joint balls use saturation-pushed slot colours (grey/
  black void before) and smaller joint balls; Starter Rookie
  palettes deepened and white shells tinted toward the palette.
- Preview auto-frame padding increased (wings/discs/leap poses
  were edge-cropped). `?sword=draw|attack` screenshot switch fixed.
- All 32 preset cards regenerated from the polished preview.
- Remaining source-design limits: Aeolus Model H shoulder blades
  still angle out (original wing units), BreakMan is a decimated
  leap statue with his source-missing leg, Red Joker discs /
  Black Ace + Beast Soul wings are huge in the source models,
  Falzar idles airborne, Dive-source legs are thin.

## Build 62 — every preset audited and fixed, cards match previews

- Full preset audit (all 32 cards + 6 starters, preview beside card).
  Root causes fixed: (1) parts with different texture images were
  concatenated into one mesh, so UVs sampled the wrong atlas (X/Zero
  rendered white) — parts now split per texture image; (2) rigged
  sources shipped T-pose/dynamic poses, so full sets read as statues
  and pivot animation exploded far-from-joint pieces — skeletons are
  re-posed to a neutral idle stance at build time; (3) missing/tiny
  pieces borrowed Normal's in full sets (BreakMan's blue bucket foot,
  borrowed shoulder pads) — borrowing is mix-only now; (4) the 7 static
  X armours are shell-only models, so they keep the fitted stitched
  skin as their body, while complete-character sources have no body
  inside; (5) BreakMan keeps his exact leap assembly with whole-body
  animation only; (6) heroic base-pose pivot maths actually applies;
  (7) preview auto-frames to each model's bounds and EXE faces camera;
  (8) choosing a preset leaves the Starter Rookie behind, and the six
  starters render as their own palette/body/crest Navi again.
- All preset cards regenerated from the fixed preview render, so the
  card underneath matches the model above it.
- ShadowMan: TWO blades sheathed crossed on his back at idle, hands
  empty. A sword chip draws ONE with his right hand (over-shoulder
  arc, chip colour/length on the drawn blade), swings, then returns
  it to his back. The second blade stays sheathed.

## Build 61 — mix-and-match rebuilt on one canonical frame

- Root-cause fix for Build 59's messed-up mixes: every mix piece is now
  normalised at build time (`models/build_armour_parts.py`) onto one
  canonical adult frame. Rigged sources are segmented by dominant bone
  weight, landmarks come from the skeleton, and each segment (head, torso,
  shoulders, upper/lower arms, upper/lower legs, feet) gets a rigid +
  uniform-scale transform onto the canonical segment — T-pose arms come
  down to a slight-down idle, dynamic poses straighten segment by segment.
  Mix pieces ship as extra GLB nodes (`mix_<id>_<sub>`) sharing the same
  meshes; full-set presets keep their exact original assembly untouched.
- Skin under mixes is fitted to the canonical frame once (no skin head —
  helmets carry their own face), palette suit + cuffs/collars/joint balls
  sized to canonical limbs, so any normalised piece stitches over it.
- 27 armour sources. Seven new presets with cards: Lan Hikari, Zero Ver.Ke,
  Beast Soul, Shadow Armor, Omega Zero, Red Joker, Black Ace (the Star
  Force file held both forms; the Ciel/Omega file is Omega Zero).
- BreakMan (static twisted leap, missing leg) and Lan Hikari are full
  preset only — marked ★ in mix pickers, excluded from Random Mix; saved
  looks using them fall back to Normal pieces. Zero Ver.Ke, Force Armor
  Ver.Ke and Shadow Armor have no separate shoulder pads, so their mix
  shoulders borrow Normal's.
- ShadowMan carries no sword by default (built-in Muramasa hidden); using
  a sword chip spawns a blade in EACH hand for the swing, matching the
  chip's colour/length (Sword/Wide/Long/elemental/Life), then despawns.
  Applies to player and opponent ShadowMan.
- Includes Peter's Build 60: virus chip drop rates (Easy 5% / Difficult
  10% / Challenging 15%) and Challenging 3-star enemy variants with their
  own 3-star chip drops.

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

## Sculpted Navi model (Prisma 3D import, Build 33)

The code-built Navi can be replaced by a sculpted model (e.g. made in
Prisma 3D on the phone). No code change needed:

1. Export from Prisma as **GLB** (preferred — one file, materials and
   textures embedded). OBJ also works (`navi.obj` + optional
   `navi.mtl` + texture files beside it).
2. Put the file in a **`models/`** folder in the repo root, named
   exactly **`models/navi.glb`** (or `models/navi.obj`).
3. Reload the game. If the file loads, it becomes the Navi in the
   NAVI LOOKS turntable and in battle (both slots — both phones load
   the same file; see tinting below). If the file is missing or fails
   to load, the code-built Navi is used exactly as before. Add
   `?model=off` to the URL to force the code-built Navi for one load.

The game auto-fits the model: centred, feet on the panel/disc, scaled
to panel height (~2.5 world units) whatever size it was exported at.
Model it **facing +Z, Y up**, standing in a neutral A/T-pose.

### Build it in named parts (so it can bend)

One single mesh works as a statue (bob/lean/lunge only). To get the
real animations (idle sway, movement, buster raise, sword slash,
shield), build the Navi like an action figure — separate objects,
each named exactly as below, with **each object's origin/pivot at its
joint** (shoulder origin at the shoulder ball, elbow origin at the
elbow, hip origin at the hip, knee origin at the knee, head origin at
the neck, torso origin at the pelvis). Geometry hangs from the origin
(e.g. a thigh extends downwards from its hip origin).

| Part name       | What it is                     |
|-----------------|--------------------------------|
| `head`          | Head + helmet                  |
| `torso`         | Pelvis, abdomen, chest, pack   |
| `armL_upper`    | Left shoulder + upper arm      |
| `armL_lower`    | Left forearm + hand            |
| `armR_upper`    | Right shoulder + upper arm     |
| `armR_lower`    | Right forearm + hand           |
| `legL_upper`    | Left thigh                     |
| `legL_lower`    | Left shin + boot               |
| `legR_upper`    | Right thigh                    |
| `legR_lower`    | Right shin + boot              |
| `cannon`        | Buster cannon on right forearm |

Left/right are the character's own left/right when facing +Z (so
`armR` is on the viewer's left from the front — check in the
turntable; if the cannon ends up on the wrong arm, swap the L/R
names). Accepted aliases include `helmet`, `chest`/`body`/`pelvis`,
`forearmL`/`forearmR`, `thighL`/`thighR`, `shinL`/`shinR`,
`buster`/`armcannon`; names are case/underscore-insensitive. Any
unnamed extra meshes ride along with the torso. Named parts you leave
out simply don't bend.

### Materials, size, performance

- The model keeps its own materials/textures. Two optional material
  names get tinted to each player's chosen Navi colour (so the two
  battle slots differ): name a material **`armour`** (or `armor`) for
  the main colour plates and **`accent`** for glowing trim. Everything
  else is untouched.
- Keep it phone-friendly: **under ~50k triangles** total, textures
  **1024×1024 or smaller**, one GLB ideally under a few MB.
- Units don't matter (auto-fit scales by height); modelling roughly
  1.7–1.9 units tall keeps Prisma's own numbers sane.

### Rigged models, forms, PET and chips (Build 33)

- A **rigged GLB with animation clips** (skin + bones) gets full
  skeletal animation: clips are mapped to game states by name pattern
  (idle/move = debut-loop/idle/run, buster = `skill_01…`, heavy/sword
  = `skill_02…`, win, hit, death/logout), crossfaded, one-shots
  returning to idle. Effects anchor to `…BusterPoint`/`…WeaponPoint`
  bones when present. Each instance is cloned with SkeletonUtils, so
  both battle slots and the turntable animate independently.
- **Forms** in NAVI LOOKS: EXE (`models/navi.glb`, rigged), FALZAR
  (`models/falzar.glb`) and GREGAR (`models/gregar.glb`, beast forms,
  statue treatment — no clips), or CUSTOM (code-built rookie/parts).
  Choice is saved on-device and synced to the opponent; missing files
  fall back to the code-built Navi. The CPU fights as Gregar.
- **`models/pet.glb`** (optional): 3D PET presents over the menu
  intro/hero and crossfades away as the zoom lands on the functional
  screen. Tap skips; reduced-motion and `?model=off` keep the CSS PET.
- **`models/chip.glb`** (optional): battle-chip model with a generated
  label texture per chip (colour/icon/name/damage for every chip incl.
  Life Sword). It flies in on chip use and fans in on CUSTOM redraw;
  HUD chip cards stay readable text UI.
- Lighting is the game's existing hemisphere/key/rim setup in both
  the turntable and battle; pixel ratio follows the graphics tier.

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

- `index.html` — the entire game (HTML/CSS/JS, no build step). Build 40:
  SHADOWMAN form added (`models/shadowman.glb`, DAE skeleton/skin
  preserved with procedural clips: shadow_idle, shadow_attack,
  shadow_skill2_heavy, shadow_win, shadow_hit, shadow_logout;
  Muramasa skinned to the wrist). Peter's Build 36 operator/Navi
  name boxes and Build 37 compact PET screen preserved. Build 36:
  one PET only — the 3D PET model IS the menu device (canvas inside
  the device box, screen UI overlaid on its faceplate, JACK IN core
  aligned to the model's core circle, CSS shell/logo/chip hidden;
  hero tap zooms to the screen, zoom scales model + overlay
  together). Intro waits for the model (loading state, 4s cap then
  CSS fallback) and plays the chip-door clip's full motion segment
  (1.25–4.88s of the 10.42s clip; head/tail holds trimmed) at
  correct speed before the menu fades onto the screen — no skipped
  animation from intro timing races. Reduced-motion / `?model=off` /
  absent or slow model = CSS PET menu as before. Build 34:
  device-video fixes — sculpted forms no longer show the extra glowing
  muzzle ring / chest core (the floating white circle; models have their
  own cannon/emblem, charge orb still shows while charging); 3D PET
  intro presents alone on an opaque backdrop then fades into the zoomed
  menu (no ghosting over UI text; late model load skips silently, tap
  skips, zoom-out replays a short presentation); Falzar lowered so his
  claws meet the disc/panel. Build 33:
  six Starter Rookies — Male/Female × A/B/C palettes (grey-blue/cyan,
  sand-grey/amber, slate-green/mint; grey-blue/cyan, dusty rose/coral,
  lavender/violet), plain humble minimal armour over the dark suit,
  full-face visor helmets with glowing accent eye slits for all six
  (no open face/hair; female = anatomy/armour shaping + palette +
  crest: A point fin, B notched, C swept), small plain chest emblem,
  basic smooth buster, short plain ribbon, no weathering/decals/gold.
  Starter palette is armour/accent; Navi Colour stays element + PET
  shell. New players default to Male A; NAVI LOOKS has a six-card
  starter selector (turntable updates instantly); swapping any part
  exits rookie into Classic base + that part with body type and
  palette carrying over into the evolved custom look. Existing saved
  Looks are untouched (old saves have no rookie flag; the first local
  Build 33 `rookie:1` reads as Male A). Variant + body sync with the
  profile so opponents see your starter; CPU keeps its horned heavy
  look. `?rookie=mA|mB|mC|fA|fB|fC` (or `=1`) forces a starter for
  one page load (screenshots/checks, nothing saved). Build 32: anatomical Navi rebuild — body geometry is sampled profile surfaces following real human curves (deltoid/bicep/forearm taper, quad/calf bulges, pelvis/waist/ribcage/trapezius torso, skull/jaw head) with armour as curved shells hugging the body, anatomical hip/knee/ankle/shoulder/elbow/wrist pivots with joint balls, natural contrapposto A-pose stance, breathing chest and weight shift; no cylinder/box limbs. Build 31: mature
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
- `models/navi.glb` (optional, not in repo by default) — sculpted Navi
  model import; see "Sculpted Navi model" above.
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


## Build 41 — armour mix-and-match (13 sources)
Seven X armours + Proto Soul, Colonel Soul, X (Zero4), Zero, ZX Vent, ZX Aile segmented into head/torso/shoulders/arms/legs/feet in `models/armour-parts.glb` (regenerate: `models/build_armour_parts.py`). Full sets selectable as complete models; Mix & Match overlays parts on the rigged EXE base, bone-attached so they follow skeletal animation. Armour file lazy-loads on first selection. Cosmetic, saved + synced. Peter's Build 40 Chip Bag preserved. Detailed animation: armour full sets +
mix and ShadowMan/EXE are skeletal (idle/move/attack/heavy/hit/win/logout
clips, armour bone-attached) with move-hop, buster recoil, charge shake and
hit knockback; statue forms (Falzar/Gregar) get procedural breathing
bob/sway (Falzar hover-flap), panel hop-lean, attack wind-up/lunge/recoil,
charge crouch+shake, shield brace, hit flinch, death collapse, victory
bounce — CPU included. Sword blade arcs in sync with slash phases.

## Build 42 — armour on base body, swipe pickers, hero/villain cards
Full armour sets now render over the standard rigged EXE base body (all parts
bone-attached, animated, base visible in gaps) instead of floating assembled
pieces; Mix & Match unchanged in behaviour, feet seated on the disc. Preset
picker is a swipeable scroll-snap deck of hero (blue/cyan) / villain
(red/purple) cards with pre-rendered model thumbnails in `assets/cards/`
(lazy-loaded, cache-first via service worker). Per-slot style picker is
fixed-height left/right swipe strips: swipe to change (centred card wins on
settle), tap to select, single-line abbreviated labels, no text spill.
Panel text fades under the sticky PET toggle instead of clipping; MIX/form
lines wrap cleanly at 320–412px. Peter's Build 40 Chip Bag preserved.

## Build 43 — merged: Peter's chip select + Anthony's armour picker
Peter's Build 42 (folder max 3 copies, no letter codes, 331 chips, 4-chip
order select phase with order badges and OK/confirm both sides, single USE
queue, CUSTOM gauge reopen, 25 Program Advance recipes with hint + combine,
combined buster tap/hold) merged with Anthony's Build 42 (armour over base
body, swipe slot strips, hero/villain preset cards, detailed animation,
text-overflow fixes). Card thumbnails in `assets/cards/` already live.

## Build 44 — chip select in original chip row
Peter asked for no select window: the 4 drawn chips appear in the original bottom chip row, tap to set order, green OK chip confirms; queued chips stay in the same row with first chip tap-to-use.

## Build 46 — armour is the body (skinned, no overlay)
Anthony's screenshot showed the Build 43/44 approach for what it was: two
models overlaid, EXE legs/arms sticking through the armour. Fixed properly:
each armour part is retargeted from its A-pose segmentation space into the
EXE skeleton's bind space (segment-frame mapping per limb, piecewise Y remap
for torso/shoulders/head), given per-vertex bone weights (blend across
elbow/knee/shoulder/waist joints), and bound as a SkinnedMesh to the cloned
EXE skeleton. The EXE body meshes are hidden entirely. Full sets and
Mix & Match both work this way; idle/attack/heavy/hit/win/logout clips
deform the armour itself. Sources with no usable arm geometry
(Proto/Colonel/ZX) borrow Normal's arms so no limb is missing. Peter's
Build 44 chip-row select is preserved underneath.


## Build 52 — PET intro no longer stalls

The PET model's own animation clip is a step function (doors teleport
open, hold frozen, teleport shut; only the loose chip moves smoothly),
so playing it looked like a stall on a grey-doors frame. Intro is now
scripted: doors closed, PET rotates in and settles front-facing over
2.2s, then auto-advances to the menu (tap skips instantly). PET
materials fixed (full-white emissive / metallic maps read flat grey).
Profile merge can no longer blank local names/stats; names save as
typed; local profile is on screen before reveal even if cloud is slow.

## Build 51 — smooth cold-start load-in
Branded JACKING IN boot screen painted with the HTML (before CDN scripts),
smooth progress bar, fades out only when the PET intro is ready — no
CSS-PET flash, blank device or model pop-in. Early update check reloads
under the boot screen instead of mid-intro; update reloads deferred until
settled in lobby. navi.webp + pet.glb preloaded, PET shaders/textures
warmed before reveal, models cache-first with background revalidate
(pet.glb precached), min boot display + hard cap so it never strobes
or sticks. Loose battle chip hidden, front-facing body framing from
first frame (no back/green-screen or framing jump), menu overlay fades
only after zoom settles aligned, single perf readout with stabilised
FPS, boot waits (capped) for cloud/local profile so names/status never
flash empty or "Local only" first.

## Build 50 — audit P1+P2 fixes
OK chip always on-screen in portrait (chip row flex-fits 320–412px); portrait
camera pulled back so full 6×3 arena visible; CPU holds fire while player
selects chips (practice only); sticky PET toggle no longer covers headings;
BUSTER/SHIELD overlap and label truncation fixed; JACK IN core kept above
fold; landscape lobby PET capped; panels reordered (How-to, Join, Customizer,
Chip Bag, Looks, Colour) matching buttons; Customizer grid centred with
sticky stats, placement ghost preview, toast + stat flash; GAUGE label
de-duplicated; floating FX cubes removed.

## Build 49 — armour reassembles exactly, dark suit underlayer

Anthony: Build 48's body read as a basic blue blob and the armour
barely read. Fix: parts now reassemble in their EXACT original
positions/proportions (fit-scaling removed), so a full set at rest
is the source model; mix parts share the same adult frame. The body
is now a slim near-black matte suit underlayer (segmented abs, pec
relief) that only fills segmentation gaps. Source materials that
shipped metalness 1 / roughness 1 (near-black with no env map) are
forced to painted-armour PBR with a whisper of emissiveMap, and
lobby/battle key+rim lighting is brighter, so blues/whites/golds
pop like the card thumbnails. Idle is a heroic base pose (arms
slightly out, elbows soft-bent); EXE clip deltas play small around
it in idle/move and full-size for attack/heavy/hit/win/death.
Joint pivots corrected to part-centre/source-skeleton positions.
All 18 preset card thumbnails regenerated from the new assembly
(heroic pose, clean crop, no baked-in text).

## Build 48 — a body that fills the armour

Anthony asked for a body inside the armour instead of rigid parts.
Armour full sets + Mix & Match now wear their shells over a proper
adult-proportioned (~7.5 heads) dark bodysuit body built in armour
space: profile-surface torso (pelvis/waist/ribcage/pecs/traps/neck),
tapered muscle limbs, deltoids, glove fists, head with skin face and
glowing eyes for open helmets. The body is sized to the shells so it
fills waist/neck/elbow/knee/thigh gaps — no floating pieces, no
second model, no chibi. Body segments share the armour joint pivots,
so body+armour animate together from the EXE clip deltas in
turntable, battle and opponent sync. Peter's live chip select
(Build 46) preserved.

## Build 47 — rigid-part armour (no mush) + Peter live chip select

Build 45 skinned armour to the chibi EXE skeleton and distorted its
proportions. Armour parts now keep their own geometry/proportions on
an action-figure pivot hierarchy (shoulder/elbow/wrist, hip/knee/
ankle, waist, neck). The hidden EXE skeleton is only a motion
source: bone world-rotation deltas from the idle reference pose drive
the matching armour pivots each frame, pelvis translation gives root
bob. No vertex deformation. Full sets + Mix & Match, turntable +
battle; EXE body hidden.

Peter's Build 46 (combat continues during chip selection, no pause)
is merged in full underneath.


## Build 53 — proportions in both orientations

Full responsive pass. Landscape lobby is two columns (PET | panels)
instead of a tiny PET in empty space; PET sized by column width so
menu text and 44px+ tap targets survive rotation. Battle controls
scale as one fluid system (vmin/dvh), chip row sits between the
control clusters in landscape and above them in portrait, HUD/banner
type clamps with the smaller dimension. Arena camera is continuous
in aspect (no portrait/landscape jump) and fills the band between
HUD and chips both ways. One relayout path handles rotate, resize
and split-screen mid-session — PET zoom, renderer and camera
recompute without reload and lobby scroll position is preserved.
Verified headless at 412x915, 915x412, 360x740, 740x360, 320x568,
568x320 plus rotate-mid-lobby and rotate-mid-battle.

## Build 55 — seven more models, skin base for Mix & Match

New full-set presets + mix-and-match sources (13 → 20): ZX Model H,
Atlas Model F, Fighting Fefnir, Aeolus Model H, Sealed X, Force
Armor Ver.Ke and BreakMan. Duplicates of Proto/Colonel Soul, ZX
Vent/Aile and X/Zero4 were deduped and skipped. Atlas/Aeolus files
carry a second character each; skin 0 (Atlas/Aeolus) is used.
BreakMan shipped as 54MB / 987k tris; cluster-decimated to ~14k
tris with UVs preserved and textures ≤512, so its share of
`models/armour-parts.glb` is well under 2MB (whole file ~7.1MB,
lazy-loaded only when an armour form is first selected).

Mix & Match now wears Anthony's Mega Man skin model underneath the
armour pieces instead of the procedural suit body. Skin forearms,
lower legs and feet are chopped off so armour guards/boots sit
correctly with no base bits poking out; the skin is scaled 0.94
about each joint so shells sit over it and it only fills gaps.
Full-set presets remain complete characters exactly as before,
animations included. Regenerate parts with
`models/build_armour_parts.py`.

## Build 56 — no body inside full sets

Full-set presets are now the complete character parts reassembled
exactly, with no suit body inside them (Anthony: "Why do characters
have a body inside them?"). Mix & Match keeps the trimmed Mega Man
skin base underneath the armour pieces. Animations unchanged.
Peter's Build 55 Virus Busting mode preserved.

## Build 59 — seamless stitched skin (merged with Peter's 57–58)

Peter's Build 57 (AP only on one side of the coin) and Build 58
(virus YOU WIN screen showing AP/chip drops/balance + Rematch)
merged in full. Anthony's Build 56 (no body inside full sets)
landed here too, as it never uploaded before Peter's 56.

Mix & Match skin now stitches seamlessly into the armour instead
of sitting underneath as a plain painter's-mannequin base: skin
segments are adult-ised (smaller head, slim waist/thighs), fitted
per selected piece to its inner bounds, re-suited in a detailed
panelled/circuit suit texture tinted from that piece's own sampled
palette, and bridged into the shells with armour-coloured
collars, cuffs and joint balls at neck, waist, chest, shoulders,
elbows, wrists, hips, knees and ankles. Full sets unchanged:
complete characters, no body inside, animations intact.
