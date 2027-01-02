# plug-ins/ — Pinned Upstream Repos and Bundles

This directory holds pinned upstream plugins and the owner-supplied MotionSmith
bundle. Each component is pinned to an exact commit or version so renders are
reproducible locally and in CI.

## Catalogue and pin commit table

| Component | GitHub Repository URL | Integration Method / Role | Pin Commit / Version | Status |
| --- | --- | --- | --- | --- |
| HyperFrames | https://github.com/heygen-com/hyperframes | Pinned git submodule in `plug-ins/hyperframes/`; HTML/CSS/GSAP deterministic MP4 renderer | `15fdd42` (v0.10.10) | Apache-2.0 |
| MotionMaxxing | https://github.com/Tejashmakwana/motionmaxxing | Pinned git submodule in `plug-ins/motionmaxxing/`; launch films, kinetic type, visual QA | `8c8ec0f` | Apache-2.0 |
| Lemo-Opuscar | https://github.com/lemomo-ai/lemo-opuscar | Pinned git submodule in `plug-ins/lemo-opuscar/`; 99 code-based film styles + STYLE.md | `439b98af08b04400f8fd8a8dd19cd773c0c96532` | Code MIT; docs CC BY-NC |
| MotionSmith Extract | https://github.com/jawad1020bhn/AIig (also indexed as `igAI`) | Vendored bundle in `plug-ins/motionsmith-extract/` | bundle | Keep original license and notices intact |
| Three.js Graphics | https://github.com/Harrydtt/threejs-awesome-graphics-agent-skills | Clone to `_staging/`, cherry-pick skills | latest (audit for overlap) | Audit before merge |
| 3D World Skills | https://github.com/Ryvanmedia/3d-world-skills | Clone to `_staging/`, cherry-pick | latest | MIT |
| Shader Skills | https://github.com/gokayfem/shader-skills | Clone to `_staging/`, cherry-pick | latest | — |
| 3Dviz Pro Max | https://github.com/viettranx/3dviz-pro-max | Copy whole `skills/3dviz-pro-max/` folder | latest | MIT |
| Blender Skills | https://github.com/EL4CTEO/blender-skills | Optional; Blender 5.2 LTS+ / 5.3 | latest | MIT |
| Manim | https://github.com/ManimCommunity/manim | Isolated Python venv | latest | MIT |
| Playwright | https://github.com/microsoft/playwright | Node dependency in `plug-ins/toolkit/` | latest | Apache-2.0 |
| FFmpeg 7+ | https://github.com/FFmpeg/FFmpeg | Static build (Ubuntu 24.04 ships 6.1) | static 7+ build | Owns all encoding |
| ffmpeg-skill | https://github.com/kajisho5/ffmpeg-skill | `npx ffmpeg-skill setup` | latest | MIT |

## Baseline system requirements

- **Node.js 20+** (existing toolkit verified on Node 22.22.3; HyperFrames recommends Node 22.19+)
- **FFmpeg 7+** (Ubuntu 24.04 ships 6.1 — install a static 7+ build from https://johnvansickle.com/ffmpeg/)
- **Python 3.11+**

## Installing

```bash
bash plug-ins/install.sh --runtime
```

The install script clones pinned submodules and bootstraps the Node toolkit. See
`install.sh` for details.

## MotionSmith Extract

The MotionSmith bundle is vendored at `plug-ins/motionsmith-extract/`. **Keep the
original license and notices intact.** Patch behavior in wrapper scripts rather than
modifying the bundle directly.
