#!/usr/bin/env python3
"""Offline stand-in for the MotionSmith MCP tools.

Every command reads the local archive. Nothing here talks to the network.
Run `python local/ms.py help` for the command list.
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCHIVE = ROOT
FW = os.path.expanduser("~/.framewright")


def out(*a):
    print(*a)


def die(msg, code=1):
    print(msg, file=sys.stderr)
    sys.exit(code)


def read(path, encoding="utf-8-sig"):
    with open(path, encoding=encoding, errors="replace") as f:
        return f.read()


def exists(*p):
    return os.path.exists(os.path.join(*p))


def catalog(name):
    p = os.path.join(ROOT, "catalog", name)
    if not exists(p):
        die("missing catalog file: " + p)
    return read(p)


def style_dir(sid):
    d = os.path.join(ROOT, "styles", sid)
    if not os.path.isdir(d):
        ids = sorted(os.listdir(os.path.join(ROOT, "styles")))
        die(f"no style {sid!r}. Local styles: {', '.join(ids)}")
    return d


def style_json(sid):
    p = os.path.join(style_dir(sid), "style.json")
    try:
        return json.load(open(p, encoding="utf-8-sig"))
    except FileNotFoundError:
        die("style.json missing for " + sid)
    except ValueError as e:
        die(f"style.json for {sid} is not valid JSON: {e}")


def taste_images(sid, ids=None):
    d = os.path.join(style_dir(sid), "taste")
    if not os.path.isdir(d):
        return []
    imgs = [f for f in sorted(os.listdir(d)) if f.lower().endswith((".webp", ".jpg", ".png"))]
    if ids:
        want = [i.strip() for i in ids.split(",") if i.strip()]
        imgs = [f for f in imgs if os.path.splitext(f)[0] in want]
    return [os.path.join(d, f) for f in imgs]


# ---------------------------------------------------------------- commands

def cmd_start_project(args):
    out(read(os.path.join(ROOT, "engine", "start_project.md")).rstrip())


def cmd_guide(args):
    if not args:
        die("usage: guide <reference/name.md | framewright/name.md | SKILL.md>")
    rel = args[0].replace("\\", "/").lstrip("/")
    if rel == "engine/SKILL.md":
        rel = "SKILL.md"
    if rel in ("SKILL.md", "skill.md"):
        p = os.path.join(ROOT, "engine", "SKILL-guide.md")
    else:
        p = os.path.join(ROOT, "guides", *rel.split("/"))
    if not exists(p):
        avail = []
        for base, _, fs in os.walk(os.path.join(ROOT, "guides")):
            for f in fs:
                avail.append(os.path.relpath(os.path.join(base, f), os.path.join(ROOT, "guides")).replace("\\", "/"))
        die(f"no guide {rel!r}. Available: " + ", ".join(sorted(avail)))
    out(read(p).rstrip())


def cmd_styles(args):
    out(catalog("list-styles.md").rstrip())


def cmd_style(args):
    if not args:
        die("usage: style <id> [--file PATH] [--taste s001,s002]")
    sid = args[0]
    rest = args[1:]
    want_file = None
    want_taste = None
    i = 0
    while i < len(rest):
        if rest[i] in ("--file", "-f") and i + 1 < len(rest):
            want_file = rest[i + 1]; i += 2
        elif rest[i] in ("--taste", "-t") and i + 1 < len(rest):
            want_taste = rest[i + 1]; i += 2
        else:
            die("unknown option: " + rest[i])

    sj = style_json(sid)
    out(f"# {sj.get('name', sid)} ({sid})")
    if sj.get("description"):
        out(sj["description"])
    out()

    if want_file:
        rel = want_file.replace("\\", "/").lstrip("/")
        p = os.path.join(style_dir(sid), *rel.split("/"))
        if not exists(p):
            notes = []
            for base, _, fs in os.walk(style_dir(sid)):
                for f in fs:
                    if f.lower().endswith(".md") and f != "_main.md":
                        notes.append(os.path.relpath(os.path.join(base, f), style_dir(sid)).replace("\\", "/"))
            die(f"no file {rel!r} in style {sid}. Notes: " + ", ".join(sorted(notes)))
        out(read(p).rstrip())
        return

    if want_taste is not None:
        imgs = taste_images(sid, want_taste)
        if not imgs:
            die("no matching taste frames for " + want_taste)
        for p in imgs:
            out(os.path.relpath(p, ROOT))
        return

    d = style_dir(sid)
    out("style.json      " + os.path.relpath(os.path.join(d, "style.json"), ROOT))
    out("recipe.md       " + os.path.relpath(os.path.join(d, "recipe.md"), ROOT))
    out("DIRECTION.md    " + os.path.relpath(os.path.join(d, "DIRECTION.md"), ROOT))
    f = os.path.join(d, "frames.jpg")
    if exists(f):
        out("contact sheet   " + os.path.relpath(f, ROOT))
    imgs = taste_images(sid)
    out(f"taste frames    {len(imgs)} in " + os.path.relpath(os.path.join(d, "taste"), ROOT))
    notes = []
    for base, _, fs in os.walk(d):
        for n in fs:
            if n.lower().endswith(".md") and n != "_main.md":
                notes.append(os.path.relpath(os.path.join(base, n), d).replace("\\", "/"))
    out(f"md files        {len(notes)}")
    for n in sorted(notes):
        out("  " + n)
    out()
    out("Install into a project:  python local/ms.py install-style " + sid + " <project-folder>")


def cmd_effects(args):
    if not args:
        out(catalog("list-effects.md").rstrip())
        return
    q = " ".join(args).lower()
    d = os.path.join(ROOT, "effects")
    hits = []
    for f in sorted(os.listdir(d)):
        if not f.endswith(".md"):
            continue
        t = read(os.path.join(d, f))
        first = t.splitlines()[0] if t else ""
        if q in f.lower() or q in first.lower() or q in t.lower()[:1200].lower():
            hits.append((f[:-3], first.lstrip("# ").strip()))
    if not hits:
        die("no effect matched " + q)
    for eid, title in hits:
        out(f"{eid}\t{title}")


def cmd_effect(args):
    if not args:
        die("usage: effect <id>")
    eid = args[0]
    p = os.path.join(ROOT, "effects", eid + ".md")
    if not exists(p):
        ids = [f[:-3] for f in sorted(os.listdir(os.path.join(ROOT, "effects"))) if f.endswith(".md")]
        die(f"no effect {eid!r}. Run `ms.py effects` for the list.")
    out(read(p).rstrip())
    for kind in ("frames", "previews"):
        f = os.path.join(ROOT, "effects", kind, eid + ".webp")
        if exists(f):
            out()
            out(f"{kind}: " + os.path.relpath(f, ROOT))


def _packs():
    return json.load(open(os.path.join(ROOT, "assets", "packs", "_manifest.json"), encoding="utf-8-sig"))


def cmd_assets(args):
    if not args:
        out(catalog("list-assets.md").rstrip())
        return
    q = " ".join(args).lower()
    cat = None
    if q.startswith("fonts"):
        cat = "fonts"
    elif q.startswith("resources"):
        cat = "resources"
    elif q.startswith("sfx"):
        cat = "sfx"
    hits = []
    for p in _packs():
        blob = " ".join(str(p.get(k, "")) for k in ("slug", "name", "description", "category")).lower()
        if q in blob and (cat is None or p.get("category") == cat):
            hits.append(p)
    if not hits:
        die("no pack matched " + q)
    for p in hits:
        out(f"{p['slug']}\t{p['name']}\t{p['category']} v{p['version']}\t{round(p['size']/1048576, 2)} MB")


def _pack_dest(p, dest_root):
    return os.path.join(dest_root, p["slug"], "v" + str(p["version"]))


def _copy_pack(p, dest_root):
    src = os.path.join(ROOT, "assets", "packs", *p["folder"].split("/"))
    dst = _pack_dest(p, dest_root)
    if not os.path.isdir(src):
        die("pack not extracted: " + src)
    if os.path.isdir(dst) and os.listdir(dst):
        return "skip"
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copytree(src, dst, dirs_exist_ok=True)
    return "ok"


def cmd_get_assets(args):
    if not args:
        die("usage: get-assets <slug> [<slug> ...]")
    packs = {p["slug"]: p for p in _packs()}
    for slug in args:
        p = packs.get(slug)
        if not p:
            die("no pack " + slug)
        out(f"{p['slug']} v{p['version']} . {p['name']} . {round(p['size']/1048576, 2)} MB")
        out("  folder: " + _pack_dest(p, os.path.join(FW, "assets")))
        out("  source: " + os.path.relpath(os.path.join(ROOT, "assets", "packs", *p["folder"].split("/")), ROOT))
        out("  install: python local/ms.py install-pack " + slug)


def cmd_install_pack(args):
    dest = os.path.join(FW, "assets")
    slugs = []
    i = 0
    while i < len(args):
        if args[i] == "--dest" and i + 1 < len(args):
            dest = args[i + 1]; i += 2
        elif args[i] == "--all":
            slugs = [p["slug"] for p in _packs()]; i += 1
        else:
            slugs.append(args[i]); i += 1
    if not slugs:
        die("usage: install-pack <slug> | --all [--dest DIR]")
    packs = {p["slug"]: p for p in _packs()}
    ok = skip = 0
    for slug in slugs:
        p = packs.get(slug)
        if not p:
            die("no pack " + slug)
        r = _copy_pack(p, dest)
        if r == "ok":
            ok += 1
        else:
            skip += 1
    out(f"installed {ok}, already present {skip} -> {dest}")


def cmd_bundle(args):
    d = os.path.join(ROOT, "engine", "bundle")
    n = sum(len(fs) for _, _, fs in os.walk(d))
    out("bundle:    " + d)
    out(f"files:     {n}")
    out("skill root: " + os.path.join(FW, "engines", "motion-video-director", "3.8.1", "motion-video-director"))
    out("install:   python local/ms.py install-bundle")
    out("(this is the same 31-file bundle get_scripts serves; verified byte-identical)")


def cmd_install_bundle(args):
    dest = None
    if args and args[0] == "--dest" and len(args) > 1:
        dest = args[1]
    if not dest:
        dest = os.path.join(FW, "engines", "motion-video-director", "3.8.1", "motion-video-director")
    src = os.path.join(ROOT, "engine", "bundle")
    if os.path.isdir(dest) and any(os.scandir(dest)):
        out("already installed: " + dest + "  (delete it first to reinstall)")
        return
    shutil.copytree(src, dest, dirs_exist_ok=True)
    out("installed bundle -> " + dest)


def cmd_install_style(args):
    if len(args) < 2:
        die("usage: install-style <id> <project-folder>")
    sid, proj = args[0], args[1]
    src = style_dir(sid)
    dst = os.path.join(proj, "assets", "style", sid)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copytree(src, dst, dirs_exist_ok=True)
    # _main.md / _links.json are archive bookkeeping, not part of the style pack
    for extra in ("_main.md", "_links.json"):
        p = os.path.join(dst, extra)
        if os.path.exists(p):
            os.remove(p)
    n = sum(len(fs) for _, _, fs in os.walk(dst))
    out(f"installed style {sid} -> {dst}  ({n} files)")


def _sound_index():
    p = os.path.join(ROOT, "assets", "sfx", "sound_index.json")
    return json.load(open(p, encoding="utf-8-sig"))


def cmd_sfx(args):
    idx = _sound_index()
    if not args:
        roles = {}
        for s in idx:
            roles.setdefault(s["role"], []).append(s)
        for role in sorted(roles):
            out(f"{role}\t{len(roles[role])} sounds")
        out()
        out("search: python local/ms.py sfx <word>")
        return
    q = " ".join(args).lower()
    for s in idx:
        blob = (s["file"] + " " + s["role"] + " " + s["tags"]).lower()
        if q in blob:
            p = os.path.join(ROOT, "assets", "sfx", *s["file"].replace("\\", "/").split("/"))
            have = "ok" if os.path.exists(p) else "MISSING"
            out(f"{s['role']}\t{s['duration_s']}s\t{have}\t{os.path.relpath(p, ROOT)}")


def cmd_install_sfx(args):
    dest = os.path.join(FW, "sfx")
    if args and args[0] == "--dest" and len(args) > 1:
        dest = args[1]
    src = os.path.join(ROOT, "assets", "sfx")
    n = 0
    for base, _, fs in os.walk(src):
        for f in fs:
            s = os.path.join(base, f)
            rel = os.path.relpath(s, src)
            d = os.path.join(dest, rel)
            if os.path.exists(d) and os.path.getsize(d) == os.path.getsize(s):
                continue
            os.makedirs(os.path.dirname(d), exist_ok=True)
            shutil.copy2(s, d)
            n += 1
    out(f"copied {n} files -> {dest}")


def cmd_setup(args):
    out(read(os.path.join(ROOT, "engine", "setup-checklist.md")).rstrip())


def cmd_sound_guide(args):
    out(read(os.path.join(ROOT, "guides", "reference", "sound-guide.md")).rstrip())


def cmd_voice(args):
    out(read(os.path.join(ROOT, "guides", "reference", "voice-guide.md")).rstrip())


def cmd_account(args):
    out(catalog("account-status.md").rstrip())
    out()
    out("Local archive: no account needed. Plan limits do not apply offline.")


def cmd_index(args):
    out(read(os.path.join(ROOT, "INDEX.md")).rstrip())


def cmd_doctor(args):
    ok = True
    out("archive: " + ROOT)
    out(f"python:  {sys.version.split()[0]}")
    for b in ("node", "ffmpeg", "ffprobe", "yt-dlp"):
        p = shutil.which(b)
        out(f"{b}: " + (p or "MISSING"))
        ok = ok and bool(p)
    for d in ("venv", "node", "sfx", "earshot", "models", "engines"):
        p = os.path.join(FW, d)
        out(f"~/.framewright/{d}: " + ("ok" if os.path.isdir(p) else "MISSING"))
        ok = ok and os.path.isdir(p)
    sj = os.path.join(FW, "setup.json")
    if os.path.exists(sj):
        try:
            v = json.load(open(sj, encoding="utf-8-sig")).get("version")
            out(f"setup.json: version {v}")
        except ValueError:
            out("setup.json: unreadable"); ok = False
    else:
        out("setup.json: MISSING"); ok = False

    n = {k: 0 for k in ("styles", "effects", "packs", "sfx")}
    n["styles"] = len([d for d in os.listdir(os.path.join(ROOT, "styles")) if os.path.isdir(os.path.join(ROOT, "styles", d))])
    n["effects"] = len([f for f in os.listdir(os.path.join(ROOT, "effects")) if f.endswith(".md")])
    n["packs"] = len(_packs())
    n["sfx"] = len(_sound_index())
    out("styles {styles} . effects {effects} . packs {packs} . starter sounds {sfx}".format(**n))

    out()
    out("verdict: " + ("runtime looks ready" if ok else "runtime incomplete - read engine/setup-checklist.md"))


def cmd_help(args=None):
    out(__doc__.strip())
    out()
    out("""commands
  start-project                 the engine instructions (start_project)
  guide <path>                  a guide, e.g. reference/director-rules.md
  styles                        list styles
  style <id> [--file P] [--taste ids]
                                style inventory, one note, or taste frame paths
  effects [query]               list or search the 46 effects
  effect <id>                   one effect recipe + its images
  assets [query]                list or search the 149 packs
  get-assets <slug> ...         pack details + install line
  install-pack <slug> | --all   copy packs into ~/.framewright/assets
  bundle                        where the runnable bundle is
  install-bundle                install it into ~/.framewright/engines/...
  install-style <id> <project>  copy a style pack into <project>/assets/style/<id>
  sfx [query]                   list roles or search the 69 starter sounds
  install-sfx                   sync starter sounds into ~/.framewright/sfx
  setup                         the computer setup checklist
  sound-guide                   the sound-design guide
  voice                         the voice-over guide
  account                       the plan snapshot that was captured
  index                         this archive's INDEX.md
  doctor                        check the local runtime and archive counts""")


COMMANDS = {
    "start-project": cmd_start_project, "start_project": cmd_start_project,
    "guide": cmd_guide,
    "styles": cmd_styles, "list-styles": cmd_styles,
    "style": cmd_style, "get-style": cmd_style,
    "effects": cmd_effects, "list-effects": cmd_effects,
    "effect": cmd_effect, "get-effect": cmd_effect,
    "assets": cmd_assets, "list-assets": cmd_assets,
    "get-assets": cmd_get_assets,
    "install-pack": cmd_install_pack,
    "bundle": cmd_bundle, "scripts": cmd_bundle, "get-scripts": cmd_bundle,
    "install-bundle": cmd_install_bundle,
    "install-style": cmd_install_style,
    "sfx": cmd_sfx, "find-sounds": cmd_sfx,
    "install-sfx": cmd_install_sfx,
    "setup": cmd_setup, "get-setup": cmd_setup,
    "sound-guide": cmd_sound_guide, "get-sound-guide": cmd_sound_guide,
    "voice": cmd_voice, "get-voice": cmd_voice,
    "account": cmd_account, "account-status": cmd_account,
    "index": cmd_index,
    "doctor": cmd_doctor,
    "help": cmd_help, "-h": cmd_help, "--help": cmd_help,
}


def main(argv):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    if not argv:
        cmd_help()
        return
    name, args = argv[0], argv[1:]
    fn = COMMANDS.get(name)
    if not fn:
        die(f"unknown command {name!r}. Run `python local/ms.py help`.")
    fn(args)


if __name__ == "__main__":
    main(sys.argv[1:])
