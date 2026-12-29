#!/usr/bin/env python3
"""Pixelvorlagen für die Malecke: rechnet die Begleiter (bilder/raum/*.webp) und die Zimmerpflanze in
vier Stufen um und legt sie als daten/malvorlagen.js ab. Braucht Pillow und numpy.

  python3 tools/malvorlagen.py            schreibt daten/malvorlagen.js
  python3 tools/malvorlagen.py bild.png   zusätzlich ein Übersichtsblatt zum Ansehen

Gesichter gelingen in den groben Stufen nicht von selbst. AUGEN, STEMPEL und MUND setzen sie von Hand.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

W = Path(__file__).resolve().parent.parent
STUFEN = [16, 24, 36, 56]
NAMEN = {"hai": "Hai", "katze": "Katze", "axolotl": "Axolotl", "waschbaer": "Waschbär", "wolf": "Wolf",
         "drache": "Drache", "projektor": "Projektor", "klappe": "Filmklappe", "pflanze": "Zimmerpflanze"}
D = "#1b1a28"   # Augen, Mund, Nase
PAL = {
    "hai": [D, "#ffffff", "#66a6cc", "#4f8ab4", "#ff98a4", "#e0687c"],
    "katze": [D, "#fff4dc", "#fba550", "#e07e2a", "#ffbcae", "#ff3040", "#22a0ff"],
    "axolotl": [D, "#ffffff", "#ffb8d2", "#ff80b0", "#f5508c", "#ffe8f2"],
    "waschbaer": [D, "#f8f8ff", "#9498ae", "#42424e"],
    "wolf": [D, "#f8faff", "#8094b0", "#5c667e", "#ffbcb6", "#ff8c96"],
    "drache": [D, "#ffffff", "#50ca8e", "#8ee4b8", "#ffa252", "#e8f6c4", "#ff9aa4"],
    "projektor": [D, "#eef2ff", "#ffd450", "#5c8cdc", "#2c3c62", "#ff9aa4"],
    "klappe": [D, "#fafaff", "#44445c", "#2c2c42", "#ffd250", "#ff9aa4", "#ff6a80"],
    "pflanze": ["#2f8f4c", "#3fae5e", "#256f3c", "#d9794f", "#f09a6c", "#4a3228"],
}
# Mitte der Augen als Anteil von Breite und Höhe, dazu die Farbe rundherum
AUGEN = {"hai": (2, (.141, .355), (.60, .35)), "axolotl": (2, (.266, .297), (.612, .297)), "waschbaer": (3, (.193, .325), (.488, .325)),
         "wolf": (2, (.245, .384), (.547, .384)), "drache": (2, (.189, .34), (.547, .34)), "projektor": (1, (.289, .547), (.539, .547)), "klappe": (2, (.359, .55), (.603, .55))}
STEMPEL = {16: ["0", "0"], 24: ["10", "00", "00"], 36: ["000", "100", "000", "000"]}
RING = {16: ["11", "01", "01"], 24: ["111", "101", "101", "111"], 36: ["1111", "1001", "1001", "1001", "1111"]}   # Filmklappe: weißer Augenring
MUND = {("axolotl", 16): (.43, .42, ["00"]), ("axolotl", 24): (.43, .42, ["0..0", ".00."]), ("axolotl", 36): (.43, .42, ["0...0", ".000."]),
        ("drache", 16): (.335, .47, ["00"]), ("drache", 24): (.335, .48, ["00"]), ("projektor", 24): (.41, .67, ["00"]), ("projektor", 36): (.41, .65, ["000"]),
        ("waschbaer", 16): (.31, .40, ["0"]), ("wolf", 16): (.349, .46, ["00"]), ("wolf", 24): (.349, .5, ["00", "..", "00"]), ("wolf", 36): (.349, .48, [".00.", ".00.", "....", "0000"]),
        ("katze", 16): (.31, .47, ["0"]), ("katze", 24): (.31, .48, ["00"]), ("katze", 36): (.31, .48, [".00.", "....", "0000"]), ("klappe", 16): (.48, .72, ["6"])}


def stempeln(z, mx, my, muster):
    h, b = len(muster), len(muster[0])
    x, y = round(mx * z.shape[1] - b / 2), round(my * z.shape[0] - h / 2)
    for j, r in enumerate(muster):
        for i, c in enumerate(r):
            if c != "." and 0 <= y + j < z.shape[0] and 0 <= x + i < z.shape[1]:
                z[y + j, x + i] = int(c)


def gesicht(name, n, z):
    H, B = z.shape
    if name in AUGEN and n in STEMPEL:
        haut, *augen = AUGEN[name]
        if (name, n) == ("hai", 16):   # sonst ragt das linke Auge über den Rand
            augen = [(.2, .355), (.6, .355)]
            z[14, 13], z[13, 13] = -1, 3
        for mx, my in augen:
            for j in range(H):
                for i in range(B):
                    if abs(i + .5 - mx * B) <= n * (.12 if name in ("projektor", "klappe") else .085) and abs(j + .5 - my * H) <= n * .105 and (z[j, i] == 0 or z[j, i] == 1 and name in ("hai", "axolotl", "drache", "klappe") and j + .5 < my * H + n * .05):
                        z[j, i] = haut
            stempeln(z, mx, my, (RING if name == "klappe" else STEMPEL)[n])
    if (name, n) in MUND:
        mx, my, muster = MUND[name, n]
        if name != "klappe":   # was die Umrechnung dort an dunklen Kästchen gelassen hat
            for j in range(H):
                for i in range(B):
                    if z[j, i] == 0 and abs(i + .5 - mx * B) < n * .07 and abs(j + .5 - my * H) < n * .075:
                        z[j, i] = {"projektor": 1, "axolotl": 2, "drache": 3}.get(name, 1)
        stempeln(z, mx, my, muster)
    if (name, n) == ("katze", 16):
        z[5:7, 0:7] = [[1, 5, 5, 1, 6, 6, 1]] * 2


def kruemel(name, z):
    """Reste der dunklen Linien: am Rand weg, unterhalb des Kopfes durch die Umgebung ersetzen"""
    if name in ("projektor", "klappe", "pflanze"):
        return
    H, B = z.shape
    kopf = {"axolotl": (.2, .77), "wolf": (0, .62), "drache": (.1, .61)}.get(name, (0, 1))
    for _ in range(4):
        alt = z.copy()
        for j in range(H):
            for i in range(B):
                if alt[j, i] != 0:
                    continue
                um = [alt[y, x] if 0 <= y < H and 0 <= x < B else -1 for y, x in ((j - 1, i), (j + 1, i), (j, i - 1), (j, i + 1))]
                if H * (.2 if name == "axolotl" else .27) <= j < H * .56 and -1 not in um and kopf[0] * B <= i <= kopf[1] * B:
                    continue
                f = [c for c in um if c > 0]
                z[j, i] = max(set(f), key=f.count) if len(f) >= 2 else -1 if -1 in um else 0


def fluten(frei, start, tiefe=None):
    """Alles, was von den Startpunkten aus über freie Bildpunkte erreichbar ist"""
    da, rand, n = start & frei, start & frei, 0
    while rand.any() and (tiefe is None or n < tiefe):
        neu = np.zeros_like(da)
        neu[1:] |= rand[:-1]
        neu[:-1] |= rand[1:]
        neu[:, 1:] |= rand[:, :-1]
        neu[:, :-1] |= rand[:, 1:]
        rand = neu & frei & ~da
        da |= rand
        n += 1
    return da


def aussen(maske):
    r = np.zeros_like(maske)
    r[0] = r[-1] = True
    r[:, 0] = r[:, -1] = True
    return fluten(maske, r)


def lesen(name):
    """Farben und Umriss einer Figur, ohne weißen Aufkleberrand und dunkle Außenlinie"""
    if name == "pflanze":
        b = Image.open(W / "bilder/raum/pflanze-tag.webp").convert("RGB")
        a = np.asarray(b)[:, 1622:2158].astype(float)
        r, g, u = a[..., 0], a[..., 1], a[..., 2]
        y, x = np.mgrid[:a.shape[0], :a.shape[1]]
        gruen = (g > r * 1.25) & (g > u * 1.12) & (y > 330) & (y < 725)
        m = 1902 - 1622
        topf = ((abs(x - m) < 90) & (y > 700) & (y < 775)) | ((abs(x - m) < 80) & (y >= 775) & (y < 890))
        return a, gruen | topf
    b = Image.open(W / f"bilder/raum/{name}.webp").convert("RGBA")
    p = np.pad(np.asarray(b), ((4, 4), (4, 4), (0, 0))).astype(float)
    a, alpha = p[..., :3], p[..., 3] > 200
    hell = (a.min(-1) > 150) & (a.max(-1) - a.min(-1) < 22)
    if name == "drache":   # weißes Stück zwischen Schwanz und Flügel gehört zum Aufkleberrand
        y, x = np.mgrid[:a.shape[0], :a.shape[1]]
        loch = (a.min(-1) > 120) & (a.max(-1) - a.min(-1) < 60) & (x > 165) & (y > 185)
        alpha, hell = alpha & ~loch, hell | loch
    weg = aussen(~alpha | hell)
    if name == "drache":
        weg |= loch
    r = np.zeros_like(weg)   # die Außenlinie ist bis zu sieben Bildpunkte dick
    r[1:] |= weg[:-1]
    r[:-1] |= weg[1:]
    r[:, 1:] |= weg[:, :-1]
    r[:, :-1] |= weg[:, 1:]
    linie = fluten((a.sum(-1) < 250) & ~weg, r, 7)
    return a, ~weg & ~linie


def rechnen(name, n):
    a, da = lesen(name)
    ys, xs = np.where(da)
    a, da = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1], da[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    pal = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in PAL[name]], float)
    nr = ((a[:, :, None] - pal) ** 2 * [.9, 1.2, 1]).sum(-1).argmin(-1)
    if name == "pflanze":   # drei Grüntöne nach Helligkeit, sonst wird alles dunkel
        g = da & (a[..., 1] > a[..., 0] * 1.25)
        hell = a.sum(-1)
        u, o = np.percentile(hell[g], (30, 72))
        nr[(nr == 5) & ~g] = 3
        nr[(a.sum(-1) < 260) & ~g & (np.arange(nr.shape[0])[:, None] < nr.shape[0] * .74)] = 5   # Erde nur oben im Topf
        nr[g] = np.where(hell[g] < u, 2, np.where(hell[g] > o, 1, 0))
    H, B = nr.shape
    s = H / n
    beste = None
    for w in ([int(np.ceil(B / s)), int(np.ceil(B / s)) + 1]):
        for v in np.linspace(0, 1, 9):   # Raster so schieben, dass es am besten auf die Figur passt
            x0 = (B - w * s) * v
            z, fehler = np.full((n, w), -1), 0.
            for j in range(n):
                o, u = int(j * s), max(int(j * s) + 1, int((j + 1) * s))
                for i in range(w):
                    l, r = max(0, int(x0 + i * s)), min(B, int(x0 + (i + 1) * s))
                    if r <= l:
                        continue
                    k, q = nr[o:u, l:r], da[o:u, l:r]
                    ist = q.sum()
                    if ist < q.size * .42:
                        fehler += ist
                        continue
                    t = np.bincount(k[q], minlength=len(pal)).astype(float)
                    t[0] *= 1.25 if name != "pflanze" else 1
                    z[j, i] = t.argmax()
                    fehler += (q.size - ist) + ist - np.bincount(k[q], minlength=len(pal))[z[j, i]]
            if beste is None or fehler < beste[0]:
                beste = (fehler, z)
    z = beste[1]
    for _ in range(2):   # einzelne Farbkrümel im Inneren gehören zur Umgebung
        alt = z.copy()
        for j in range(1, n - 1):
            for i in range(1, z.shape[1] - 1):
                um = [alt[j - 1, i], alt[j + 1, i], alt[j, i - 1], alt[j, i + 1]]
                if n >= 36 and alt[j, i] >= 0 and alt[j, i] not in um and len(set(um)) == 1:
                    z[j, i] = um[0]
    kruemel(name, z)
    sp = np.where((z >= 0).any(0))[0]
    z = z[:, sp.min():sp.max() + 1].copy()
    gesicht(name, n, z)
    return z


def text(z):
    """Zeilenweise als Text: . = leer, sonst Farbnummer"""
    return "/".join("".join("." if c < 0 else str(c) for c in r).rstrip(".") for r in z)


def main():
    alle = {k: {n: rechnen(k, n) for n in STUFEN} for k in NAMEN}
    aus = {k: {"n": NAMEN[k], "p": PAL[k], "z": {n: [int(z.shape[1]), text(z)] for n, z in v.items()}} for k, v in alle.items()}
    (W / "daten/malvorlagen.js").write_text("// erzeugt von tools/malvorlagen.py, nicht von Hand ändern\nwindow.MALVORLAGEN = "
                                            + json.dumps(aus, ensure_ascii=False, separators=(",", ":")).replace('},"', '},\n"') + ";\n")
    if len(sys.argv) > 1:
        bild = Image.new("RGB", (9 * 290, 4 * 300), "#2a2d3a")
        for i, k in enumerate(NAMEN):
            for j, n in enumerate(STUFEN):
                z = alle[k][n]
                b = Image.new("RGB", (z.shape[1], n), "#f4f1ea")
                for (y, x), c in np.ndenumerate(z):
                    if c >= 0:
                        b.putpixel((x, y), tuple(int(PAL[k][c][q:q + 2], 16) for q in (1, 3, 5)))
                s = 280 // n
                b = b.resize((b.width * s, n * s), 0)
                bild.paste(b, (i * 290 + 4, j * 300 + 8))
        bild.save(sys.argv[1])


if __name__ == "__main__":
    main()
