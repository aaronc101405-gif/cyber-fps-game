# cyber-fps-game
[github_repository_readme.md](https://github.com/user-attachments/files/35639344/github_repository_readme.md)
# AETHER STRIKE // 3D Cyber-Arena FPS

A browser-based 3D Sci-Fi Cyber-Arena First-Person Shooter built with **Three.js**, **Tailwind CSS**, and the **Web Audio API**—packaged into a single self-contained `index.html` file with zero external build dependencies.

---

## Repository Structure

```text
aether-strike-fps/
├── index.html   # Complete self-contained 3D FPS game (HTML, CSS, Three.js, Web Audio)
└── README.md    # Project documentation & deployment guide
```

---

## Key Features

- **4-Slot Tactical Weapon Arsenal (`1`–`4` or Mouse Scroll):**
  1. **Primary (`1`):** *VX-9 Pulse Carbine* — Automatic pulse assault rifle with reciprocating bolt, holographic reflex sight, diegetic ammo bar, and magazine drop reload animation (`R`).
  2. **Secondary (`2`):** *MK-IV Rail Magnum* — Precision heavy revolver with rotating 6-cell power drum, magnetic coils, red laser designator, and headshot critical multiplier.
  3. **Melee (`3`):** *Aether Plasma Katana* — Close-quarters energy blade with animated slash arc, movement speed boost, and high CQC damage.
  4. **Artillery (`4` or `G` quick-throw):** *HE-Plasma Ordnance* — Launches bouncing high-explosive plasma bombs with AoE blast radius, shockwaves, and screen shake.
- **Wave-Based Cyber-Arena Combat:**
  - Three distinct enemy classes (*Cyber-Stalkers*, *Aegis Enforcers*, and hovering *Vortex Drones*) with floating 3D health bars and pickup drops.
- **Inter-Wave Power-Up & Life Buff Terminal:**
  - Choose between permanent life buffs, shield over-capacitors, life-steal, weapon overcharge, fire-rate upgrades, and extra ordnance between waves.
- **Arcade Leaderboard Integration:**
  - Supports Operative Callsign input and automatically submits final scores via `POST` request at the end of a round.

---

## Controls

| Input | Action |
| :--- | :--- |
| **W A S D** / **Arrow Keys** | Move |
| **Mouse** | Aim / Look (Pointer Lock) |
| **Left Click (LMB)** | Fire / Melee Slash / Throw Bomb |
| **Space** | Jump |
| **Shift** | Sprint |
| **1 - 4** / **Scroll Wheel** | Switch Weapon Slot |
| **R** | Reload Primary / Secondary |
| **G** | Quick-Throw HE-Plasma Bomb |
| **1 - 3** (Between Waves) | Quick-Select Power-Up Card |
| **ESC** | Pause Simulation |

---

## How to Upload & Host on GitHub Pages

1. **Create a New Repository** on GitHub (e.g., `aether-strike-fps`).
2. **Add the Files:**
   - Upload `index.html` (exported/copied from the editor) and this `README.md` to the root of your repository.
3. **Enable GitHub Pages:**
   - Go to **Settings** → **Pages** in your repository.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select the `main` branch and `/ (root)` folder, then click **Save**.
4. **Play Live:**
   - Within a minute or two, your game will be live at `https://<your-username>.github.io/aether-strike-fps/`.

---

## Running Locally

Because `index.html` uses CDN links for Three.js and Tailwind CSS and synthesizes all sound effects procedurally via the Web Audio API, no `npm install` or bundler is required:

- **Option 1:** Double-click `index.html` to open it directly in any modern browser (Chrome, Firefox, Edge, Safari).
- **Option 2:** Serve it locally with Python (`python -m http.server 8000`) or VS Code Live Server and visit `http://localhost:8000`.
