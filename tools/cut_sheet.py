"""Cut a 2x2 chroma-key sheet (made by ChatGPT) into transparent WebP assets.
Usage: python3 tools/cut_sheet.py SHEET.png green|magenta OUTDIR MAXSIDE name1 name2 name3 name4   (TL, TR, BL, BR)"""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as ndi
KEYS = {"green": (0, 255, 0), "magenta": (255, 0, 255), "blue": (0, 0, 255)}
def cut(path, keyname, outdir, maxside, names, thr_hard=70, thr_soft=140, cols=2, rows=2, multi=False, keepgreen=False, pockets=True):
    key = KEYS[keyname]; im = Image.open(path).convert("RGB"); W, H = im.size
    arr = np.asarray(im).astype(np.float32); os.makedirs(outdir, exist_ok=True)
    for q, name in enumerate(names):
        x0 = (q % cols) * W // cols; y0 = (q // cols) * H // rows
        c = arr[y0:y0 + H // rows, x0:x0 + W // cols]
        d = np.sqrt(((c - np.array(key, np.float32)) ** 2).sum(2))
        lab, _ = ndi.label(d < thr_soft)
        border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
        bg = np.isin(lab, list(border))
        a = np.where(bg, np.clip((d - thr_hard) / (thr_soft - thr_hard), 0, 1), 1.0)
        if keepgreen: a = np.clip((d - 45) / 55, 0, 1)   # sheet has intentional green art: key out only near-pure green, also enclosed pockets
        if keyname == "green" and not keepgreen:   # owls contain no green: also remove enclosed green pockets (e.g. inside the tassel loop)
            dom = c[..., 1] - np.maximum(c[..., 0], c[..., 2])
            a = np.minimum(a, np.clip(1 - (dom - 30) / 60, 0, 1))
        if keyname == "magenta" and pockets:   # sheets on magenta contain no magenta: remove enclosed pockets (e.g. between feet)
            mg = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
            pure = (c[..., 0] > 190) & (c[..., 2] > 190) & (c[..., 1] < 110)   # only near-pure magenta (violet art is kept)
            a = np.where(pure, np.minimum(a, np.clip(1 - (mg - 110) / 60, 0, 1)), a)
        l2, n2 = ndi.label(a > 0.5)
        if n2 > 1:
            sizes = ndi.sum(a > 0.5, l2, range(1, n2 + 1))
            if multi:   # groups (e.g. 4 cupcakes): keep every sizeable piece
                keepm = np.zeros(a.shape, bool)
                for ci, sz in enumerate(sizes, 1):
                    if sz > 0.03 * sizes.max(): keepm |= ndi.binary_dilation(l2 == ci, iterations=6)
                a = np.where(keepm, a, 0)
            else:
                keep = 1 + int(np.argmax(sizes))
                a = np.where(ndi.binary_dilation(l2 == keep, iterations=6), a, 0)
        a = ndi.gaussian_filter(ndi.minimum_filter(a, size=3), 0.6)   # shave the 1-px chroma fringe
        rgb = c.copy(); soft = a < 1
        if keyname == "green":
            g2 = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]) + 12)   # despill green
            rgb[..., 1] = g2 if not keepgreen else np.where(soft, g2, rgb[..., 1])   # keepgreen: only on edges
        elif keyname == "blue":
            rgb[..., 2] = np.where(soft, np.minimum(rgb[..., 2], np.maximum(rgb[..., 0], rgb[..., 1]) + 20), rgb[..., 2])
        else:
            lim = rgb[..., 1] + 20
            rgb[..., 0] = np.where(soft, np.minimum(rgb[..., 0], lim), rgb[..., 0])
            rgb[..., 2] = np.where(soft, np.minimum(rgb[..., 2], lim), rgb[..., 2])
        o = Image.fromarray(np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8), "RGBA")
        o = o.crop(o.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())
        w, h = o.size; s = maxside / max(w, h); o = o.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)
        p = f"{outdir}/{name}.webp"; o.save(p, "WEBP", quality=88, method=6); print(p, o.size, os.path.getsize(p) // 1024, "KB")
if __name__ == "__main__":
    cut(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5:9])

def cut_one(path, keyname, outdir, maxside, name):
    """Cut a single object image (not a 2x2 sheet) on a chroma-key background."""
    import tempfile
    im = Image.open(path).convert("RGB"); W, H = im.size
    # place the single image in cell 0 of a 2x2 canvas so the sheet cutter can be reused
    canvas = Image.new("RGB", (W * 2, H * 2), tuple(KEYS[keyname])); canvas.paste(im, (0, 0))
    t = tempfile.NamedTemporaryFile(suffix=".png", delete=False).name; canvas.save(t)
    cut(t, keyname, outdir, maxside, [name, "_x1", "_x2", "_x3"])
    for n in ("_x1", "_x2", "_x3"):
        f = f"{outdir}/{n}.webp"
        if os.path.exists(f): os.remove(f)
