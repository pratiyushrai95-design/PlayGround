# Wildermere — Verdant Hollow

## Playable vertical slice

This repository contains a Three.js browser build and an Electron desktop build for one region: **Verdant Hollow**.

### Run in a browser

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

### Production build

```bash
npm run build
npm run preview
```

The web build is written to `dist/`.

### Linux desktop build

```bash
npm run desktop
```

The unpacked Electron build is written to `dist/linux-unpacked/`. This is a Linux folder package; it is not an APK/AAB or native Android application.

### Controls

- **WASD**: move
- **Space** or **E**: cast the selected spell
- **Q**: open the spellbook
- **Escape**: close the spellbook
- Save/load buttons: persist in browser local storage

### Included

- Verdant Hollow village environment and third-person follow camera
- Three usable combat spells plus STONEFLOAT: Fire, Frost, Wind, STONEFLOAT
- Distinct Gloom Wolf, Brute, Ranged, and Skitterwing enemy behaviors
- Three-rune awakening puzzle and three Hollow crystal collectibles
- Sanctuary checkpoint, combat defeat recovery, and spell/quest progression
- Versioned local save/load with rune and quest state
- Web Audio spell and combat cues
- Touch movement and casting controls for coarse-pointer/mobile layouts
- 28-entry spell registry with implemented and locked states

### Honest limitations

- This is a vertical slice, not the complete Wildermere game.
- The remaining 24 spell entries are clearly marked as locked in the spellbook.
- The requested six-region expansion is not implemented beyond Verdant Hollow.
- Native Android APK/AAB packaging was not attempted because the Android SDK and native toolchain are unavailable.
- There is no authored music track; only short procedural Web Audio effects are included.
- Houses PDF source was unavailable or empty, so house models are not based on that attachment.

# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/pratiyushrai95-design/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/pratiyushrai95-design/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/pratiyushrai95-design/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/pratiyushrai95-design/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/pratiyushrai95-design/PlayGround).
- 🛠️ [Check build runs](https://github.com/pratiyushrai95-design/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/pratiyushrai95-design/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/pratiyushrai95-design).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->
