"""Cuts the 11 scene islands out of the welcome artwork (GrabCut) and rebuilds an island-free sky, so the app can lay the islands out in code."""
import cv2, numpy as np, os, sys
SRC = '/root/.claude/uploads/956218ab-0aae-5866-ba9d-a95bbd0f808f/3ac70882-image.png'
BOX = [(70,205,320,415),(285,130,535,350),(515,125,780,350),(735,205,1000,405),(0,385,280,635),(735,385,1024,640),
       (0,630,282,895),(745,625,1024,895),(0,885,320,1130),(685,1060,1010,1375),(15,1095,385,1380)]
im = cv2.imread(SRC); H, W = im.shape[:2]
union = np.zeros((H, W), np.uint8); outs = []
for k, (x0, y0, x1, y1) in enumerate(BOX):
    mask = np.zeros((H, W), np.uint8)
    pad = 14
    gx0, gy0, gx1, gy1 = max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + pad)
    mask[gy0:gy1, gx0:gx1] = cv2.GC_PR_BGD
    mask[y0 + 8:y1 - 8, x0 + 8:x1 - 8] = cv2.GC_PR_FGD
    mask[(y0 + y1) // 2 - 20:(y0 + y1) // 2 + 20, (x0 + x1) // 2 - 30:(x0 + x1) // 2 + 30] = cv2.GC_FGD
    # outside the pad = sure background
    sub = im[gy0:gy1, gx0:gx1]; sm = mask[gy0:gy1, gx0:gx1].copy()
    sm[0, :] = cv2.GC_BGD; sm[-1, :] = cv2.GC_BGD; sm[:, 0] = cv2.GC_BGD; sm[:, -1] = cv2.GC_BGD
    bgd = np.zeros((1, 65)); fgd = np.zeros((1, 65))
    cv2.grabCut(sub, sm, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    fg = ((sm == cv2.GC_FGD) | (sm == cv2.GC_PR_FGD)).astype(np.uint8) * 255
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
    if n > 1: fg = ((lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])) * 255).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    fg = cv2.GaussianBlur(fg, (0, 0), 1.2)
    rgba = cv2.cvtColor(sub, cv2.COLOR_BGR2BGRA); rgba[..., 3] = fg
    ys, xs = np.nonzero(fg > 20); rgba = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    cv2.imwrite(f'/tmp/isl/i{k + 1:02d}.png', rgba)
    full = np.zeros((H, W), np.uint8); full[gy0:gy1, gx0:gx1] = fg; union = np.maximum(union, full)
    print(k + 1, rgba.shape[1], 'x', rgba.shape[0])
cv2.imwrite('/tmp/isl/union.png', union)
# island-free sky: horizontal interpolation of the sky around each masked run, then smooth
m = cv2.dilate((union > 20).astype(np.uint8), np.ones((15, 15), np.uint8)) > 0
out = im.astype(np.float32).copy()
for y in range(H):
    row = m[y]
    if not row.any(): continue
    xs_ok = np.nonzero(~row)[0]
    for c in range(3): out[y, :, c] = np.interp(np.arange(W), xs_ok, im[y, xs_ok, c])
fill = out.astype(np.uint8)
blur = cv2.GaussianBlur(fill, (0, 0), 14)
mm = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 6)[..., None]
res = (im * (1 - mm) + blur * mm).astype(np.uint8)
cv2.imwrite('/tmp/isl/bg_clean.png', res)
print('done')
