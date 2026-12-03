"""Cuts the jewelled Teacher Amma out of the ChatGPT home design (silhouette-guided GrabCut + glow/grass colour gating) -> art/home/teacher.webp
Usage: python3 tools/cut_teacher_home.py SRC.png"""
import sys, numpy as np, cv2
from PIL import Image
src = cv2.imread(sys.argv[1]); H, W = src.shape[:2]
poly = np.array([(332,318),(485,318),(520,350),(528,400),(530,470),(548,500),(566,540),(572,700),(578,1000),(580,1130),(548,1250),(292,1252),(298,1120),(288,980),(296,830),(292,740),(298,690),(304,640),(310,590),(322,555),(318,500),(322,430),(330,380)], np.int32)
outer = np.zeros((H, W), np.uint8); cv2.fillPoly(outer, [poly], 255)
core = cv2.erode(outer, np.ones((37, 37), np.uint8))
mask = np.full((H, W), cv2.GC_BGD, np.uint8); mask[outer > 0] = cv2.GC_PR_BGD; mask[core > 0] = cv2.GC_FGD
bgd = np.zeros((1, 65)); fgd = np.zeros((1, 65)); cv2.grabCut(src, mask, None, bgd, fgd, 10, cv2.GC_INIT_WITH_MASK)
fg = ((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)).astype(np.uint8) * 255
hsv = cv2.cvtColor(src, cv2.COLOR_BGR2HSV).astype(np.float32); h, s, v = hsv[..., 0] * 2, hsv[..., 1] / 255, hsv[..., 2] / 255
face = np.zeros((H, W), bool); face[318:560, 330:505] = True
glow = (v > 0.9) & (s < 0.32) & ((h > 300) | (h < 75)) & ~face             # pink / peach glow
glow |= (h >= 36) & (h <= 80) & (s > 0.14) & (s < 0.52) & (v > 0.9)         # pale-yellow sun rays (white flowers have s<0.12: kept)
glow |= (h >= 80) & (h <= 170) & (s > 0.2)                                   # grass at the hem
fg[glow] = 0
fg[:430, 508:] = 0; fg[1135:, 538:] = 0; fg[:322, :] = 0
fg[318:430, 505:540] = 0
fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
n, lab, st, _ = cv2.connectedComponentsWithStats(fg); fg = ((lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])) * 255).astype(np.uint8)
inv = cv2.bitwise_not(fg); ff = inv.copy(); m2 = np.zeros((H + 2, W + 2), np.uint8); cv2.floodFill(ff, m2, (0, 0), 0); fg = cv2.bitwise_or(fg, ff)
fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)); fg = cv2.erode(fg, np.ones((3, 3), np.uint8)); fg = cv2.GaussianBlur(fg, (0, 0), 1.0)
rgba = cv2.cvtColor(src, cv2.COLOR_BGR2BGRA); rgba[..., 3] = fg
ys, xs = np.nonzero(fg > 20); rgba = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
cv2.imwrite('/tmp/teacher_home.png', rgba)
Image.open('/tmp/teacher_home.png').save('art/home/teacher.webp', 'WEBP', quality=90, method=6); print(rgba.shape)
t = Image.open('/tmp/teacher_home.png'); ims = []
for col in ((80, 50, 150, 255), (250, 200, 190, 255)):
    bg = Image.new('RGBA', (t.width + 40, t.height + 40), col); bg.alpha_composite(t, (20, 20)); ims.append(bg.convert('RGB').resize((int((t.width + 40) * .6), int((t.height + 40) * .6))))
s = Image.new('RGB', (ims[0].width * 2 + 10, ims[0].height)); s.paste(ims[0], (0, 0)); s.paste(ims[1], (ims[0].width + 10, 0)); s.save('/tmp/teacher_prev.png')
