# AI Motion Graphics Harness

A code-first AI motion graphics harness for building deterministic, frame-locked video. Built from the **AI Motion Graphics Harness Blueprint** (made with Sesame).

## Layout

```
harness-root/
├── AGENTS.md                     # Master routing guide: which skill/plugin owns what
├── skills-lock.json              # Exact versions/hashes for installed skills
├── .agents/
│   ├── skills/                   # One subfolder per skill (loaded on demand)
│   └── references/               # Shared non-conflicting lookup notes
├── plug-ins/                     # Pinned upstream repos and bundles
│   ├── README.md                 # Catalogue and pin commit table
│   ├── install.sh                # Bootstraps submodules and runtime (--runtime)
│   ├── motionsmith-extract/      # Owner-supplied MotionSmith bundle (intact license)
│   └── toolkit/                  # Pinned Node manifest and lockfile
├── specs/                       # Scene specification JSON (one per video)
├── scenes/                      # Generated code per scene
├── render/                      # Deterministic capture and compilation scripts
├── qa/                          # Verification tooling and gate outputs
├── out/                         # Final rendered MP4s (gitignored)
└── .github/workflows/           # CI rendering
```

## Quick start

```bash
# Install runtime + pinned plugins
bash plug-ins/install.sh --runtime

# Read the routing guide
cat AGENTS.md
```

## Principles

- **Code-first**: the LLM writes deterministic animation code (Remotion, HyperFrames/GSAP, Three.js, Manim) so typography stays crisp, timing is exact to the frame, and scenes are editable.
- **One owner per topic**: every rendering, styling, animation, and post-processing job has exactly one owning plugin or skill.
- **Load skills contextually**: only load the SKILL.md files needed for the active task.
- **Verify before full render**: inspect stills / contact sheets before committing to a long render.
- **Pin every dependency**: submodules, npm packages, Python environments, and skills stay pinned to exact commits or versions.
