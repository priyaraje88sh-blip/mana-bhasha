"""Moves the big floating island in bg_main to the middle of the sky (between the two cloud banks). One-off art edit."""
import numpy as np, cv2
from PIL import Image
SRC = '/root/.claude/uploads/956218ab-0aae-5866-ba9d-a95bbd0f808f/bfec240c-image.png'
im = cv2.cvtColor(cv2.imread(SRC), cv2.COLOR_BGR2RGB)
x0, y0, x1, y1 = 205, 318, 360, 455
rect = np.zeros(im.shape[:2], np.uint8); rect[y0:y1, x0:x1] = 255
clean = cv2.inpaint(im, rect, 9, cv2.INPAINT_TELEA)
# soften the inpainted patch with a gentle blur inside the rectangle (sky is smooth there)
blur = cv2.GaussianBlur(clean, (0, 0), 6); clean[y0:y1, x0:x1] = blur[y0:y1, x0:x1]
# island silhouette = where the original differs a lot from the clean sky
diff = np.abs(im[y0:y1, x0:x1].astype(int) - clean[y0:y1, x0:x1].astype(int)).sum(2)
m = (diff > 95).astype(np.uint8) * 255
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); m = cv2.dilate(m, np.ones((3, 3), np.uint8), iterations=2)
n, lab, st, _ = cv2.connectedComponentsWithStats(m); keep = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); m = ((lab == keep) * 255).astype(np.uint8)
m = cv2.GaussianBlur(m, (0, 0), 1.6).astype(np.float32) / 255
out = clean.copy()
tx, ty = 455 - (x1 - x0) // 2, 300           # new top-left of the patch (island centre ~ x=455)
patch = im[y0:y1, x0:x1].astype(np.float32); sky = out[ty:ty + (y1 - y0), tx:tx + (x1 - x0)].astype(np.float32)
out[ty:ty + (y1 - y0), tx:tx + (x1 - x0)] = (patch * m[..., None] + sky * (1 - m[..., None])).astype(np.uint8)
Image.fromarray(out).save('/tmp/bg_moved.png')
big = Image.fromarray(out).resize((1470, 2205), Image.LANCZOS)
from PIL import ImageFilter
big = big.filter(ImageFilter.UnsharpMask(radius=2.2, percent=110, threshold=2))
big.save('art/bg/bg_main.webp', 'WEBP', quality=82, method=6)
print('ok')
