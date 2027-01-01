# Approval log — style gate (STOP 1) + first frame (STOP 2)

- 2027-01-01 · Style frames rendered from real scene code (`s01`, `s08`) in both styles via
  `06-code/render-style-frames.sh`; 1080×1920 PNGs in `04-design/style-frames/`.
- Recommended: **vox** (see `TASTE.md` §2 for taste-frame justification).
- 2027-01-01 · **HUMAN APPROVAL: `vox`** (style gate passed at STOP 1).
- Status after STOP 1: style locked; scene 1 built fully, first frame rendered, **STOP 2 awaited**.

## STOP 2 — FIRST-FRAME GATE (v001, awaiting human)

- 2027-01-01 · Scene 1 (hook, 0.0–4.2 s) built in `06-code/src/scenes/s01.js`; geometry helpers
  fixed in `06-code/src/lib/art.js` (`capsule()` now a smooth filled limb outline — no joint seams).
- First frame (t=0.10 s, 1080×1920): **`first-frame-v001.png`**
  sha256 `c88e257743c7e5ba17e87eb70e4809cf9ba03aae1e268d0fec9f11f6d5e2549f`.
- Animation check frames (same render, `07-renders/drafts/`):
  `posture-12-week_s01_0.10s_v001.png` · `1.40s` · `2.90s` · `3.90s`.
- Next: human approves the first frame → build all remaining scenes → critic pass → chunked render.

| Style | Scene | File | sha256 |
|---|---|---|---|
| vox | 1 (hook, 1.40 s) | `style-frames/posture-12-week_style-vox_s01_v001.png` | `3419876011765af505bf9c0e1c656898737ee41263be75f1dd1816f1005a03ca` |
| vox | 8 (montage, 25.40 s) | `style-frames/posture-12-week_style-vox_s08_v001.png` | `ed1b98e6f1cbaf7fade9909d48ef5e1a58db34da93199e5beda9106413b9cbd1` |
| kinetic-edit | 1 (hook, 1.40 s) | `style-frames/posture-12-week_style-kinetic-edit_s01_v001.png` | `97c5f067b850ca07fe75699a61bc05b6a45741e9262c432e921a47742a0f573d` |
| kinetic-edit | 8 (montage, 25.40 s) | `style-frames/posture-12-week_style-kinetic-edit_s08_v001.png` | `77fb4b74c65e55ffc7afb2f47acbcb7479a4a28bd0ba4ecce9f44a9d77b0c0a1` |
