"""Turn the user's AI-generated pictures into layers for the vox style (see ASSETS.md section 6).

Usage:  python layerize.py <in_dir> <out_dir> [--key auto|flat|ai]
        python layerize.py --selftest

File names start with <beat>_<role>_ (role: plate, photo, mid, cut, prop).
- plate / photo: copied opaque (max 4096 px).
- mid / cut / prop: background removed. 'flat' keys out the one flat colour around the edge (soft edge, green spill
  removed, 1 px erode, trimmed). 'ai' uses rembg (pip install rembg). 'auto' = flat when the edge is one colour, else ai.
Writes <out_dir>/layers.json: [{file, role, w, h, anchor: [x, y] (bottom centre of the object), keyed: flat|ai|none}].
Needs: Pillow, numpy.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

ROLES_CUT, ROLES_KEEP = ('mid', 'cut', 'prop'), ('plate', 'photo')
MAX = 4096


def role_of(name):
    parts = os.path.splitext(name)[0].split('_')
    return parts[1] if len(parts) > 2 and parts[1] in ROLES_CUT + ROLES_KEEP else None


def edge_colour(rgb):
    """Median colour of a 2% border and how uniform it is (max channel std)."""
    h, w, _ = rgb.shape; b = max(2, int(min(h, w) * 0.02))
    edge = np.concatenate([rgb[:b].reshape(-1, 3), rgb[-b:].reshape(-1, 3), rgb[:, :b].reshape(-1, 3), rgb[:, -b:].reshape(-1, 3)])
    return np.median(edge, axis=0), edge.std(axis=0).max()


def key_flat(img):
    rgb = np.asarray(img.convert('RGB')).astype(np.float32)
    bg, _ = edge_colour(rgb)
    d = np.sqrt(((rgb - bg) ** 2).sum(axis=2))
    a = np.clip((d - 40) / (110 - 40), 0, 1)  # soft edge: < 40 = background, > 110 = object
    if bg[1] > bg[0] + 60 and bg[1] > bg[2] + 60:  # green screen: pull green down to the other channels on the edge
        g = rgb[..., 1]; cap = np.maximum(rgb[..., 0], rgb[..., 2])
        rgb[..., 1] = np.where(g > cap, cap + (g - cap) * a, g)
    alpha = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))  # erode 1 px against halos
    out = Image.fromarray(rgb.clip(0, 255).astype(np.uint8)); out.putalpha(alpha)
    return out


def key_ai(img):
    try:
        from rembg import remove
    except ImportError:
        sys.exit('This picture has no flat background. Install the AI cutter (pip install rembg) or regenerate it on '
                 'a plain flat #00FF00 background.')
    return remove(img.convert('RGB')).convert('RGBA')


def trim(img, pad=8):
    box = img.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if not box: return img
    l, t, r, b = box
    return img.crop((max(0, l - pad), max(0, t - pad), min(img.width, r + pad), min(img.height, b + pad)))


def fit(img):
    s = MAX / max(img.size)
    return img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS) if s < 1 else img


def run(src, dst, key='auto'):
    os.makedirs(dst, exist_ok=True); out = []
    for name in sorted(os.listdir(src)):
        if not name.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')): continue
        role = role_of(name)
        if not role: print('skip (name must start with <beat>_<role>_):', name); continue
        img = fit(Image.open(os.path.join(src, name)))
        mode = 'none'
        if role in ROLES_CUT:
            mode = key if key != 'auto' else ('flat' if edge_colour(np.asarray(img.convert('RGB')).astype(np.float32))[1] < 12 else 'ai')
            img = trim(key_flat(img) if mode == 'flat' else key_ai(img))
        else:
            img = img.convert('RGB')
        f = os.path.splitext(name)[0] + '.png'
        img.save(os.path.join(dst, f), optimize=True)
        anchor = [img.width / 2, img.height]
        if img.mode == 'RGBA':
            box = img.getchannel('A').getbbox()
            if box: anchor = [(box[0] + box[2]) / 2, box[3]]
        out.append({'file': f, 'role': role, 'w': img.width, 'h': img.height, 'anchor': anchor, 'keyed': mode})
        print(f'{f}: {role}, {img.width}x{img.height}, key {mode}')
    json.dump(out, open(os.path.join(dst, 'layers.json'), 'w'), indent=1)
    return out


def selftest():
    import tempfile
    d = tempfile.mkdtemp(); src, dst = os.path.join(d, 'in'), os.path.join(d, 'out'); os.makedirs(src)
    im = Image.new('RGB', (400, 600), (0, 255, 0))
    from PIL import ImageDraw
    ImageDraw.Draw(im).ellipse((100, 200, 300, 500), fill=(180, 40, 40))
    im.save(os.path.join(src, 'b1_cut_ball.png')); Image.new('RGB', (300, 500), (200, 190, 170)).save(os.path.join(src, 'b1_plate_wall.jpg'))
    im.save(os.path.join(src, 'notes.png'))
    L = {l['file']: l for l in run(src, dst)}
    assert set(L) == {'b1_cut_ball.png', 'b1_plate_wall.png'}, L
    c = Image.open(os.path.join(dst, 'b1_cut_ball.png'))
    assert c.mode == 'RGBA' and abs(c.width - 216) <= 2 and abs(c.height - 316) <= 2, c.size  # ball + 8 px pad, 1 px erode
    assert c.getpixel((108, 158))[3] == 255 and c.getpixel((2, 2))[3] == 0, 'inside opaque, outside clear'
    assert max(c.getpixel((108, 158))[:3]) == 180 and L['b1_cut_ball.png']['keyed'] == 'flat'
    assert abs(L['b1_cut_ball.png']['anchor'][1] - 308) <= 2 and L['b1_plate_wall.png']['keyed'] == 'none'
    print('selftest ok')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--selftest']: selftest()
    elif len(a) >= 2: run(a[0], a[1], a[a.index('--key') + 1] if '--key' in a else 'auto')
    else: sys.exit(__doc__)
