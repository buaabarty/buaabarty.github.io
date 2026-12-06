# -*- coding: utf-8 -*-
"""Precompute the image-watermark demo (/teach/ai-intro/tools/imgwm/).

Three ways to hide a message in an image, each tested against common edits:
  - LSB: the message in the lowest bit of each pixel (textbook steganography, written here)
  - DWT-DCT: invisible-watermark (MIT, https://github.com/ShieldMnt/invisible-watermark),
    the library used by Stable Diffusion's reference scripts
  - TrustMark: Adobe's neural watermark (MIT, https://github.com/adobe/trustmark)

Run with a Python that has trustmark and invisible-watermark installed (TrustMark needs Python <= 3.12):
  PYTHONUTF8=1 pip install trustmark invisible-watermark
  python scripts/gen_imgwm.py <folder with source images>
"""
import io
import json
import os
import sys

import cv2
import numpy as np
from imwatermark import WatermarkDecoder, WatermarkEncoder
from PIL import Image, ImageEnhance
from trustmark import TrustMark

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "teach", "ai-intro", "tools", "imgwm", "data")
os.makedirs(OUT, exist_ok=True)
IMAGES = [("belamy", "l6_belamy.png"), ("tower", "l1_shanghaitower.jpg"), ("drone", "l7_drone.jpg")]
MSG = "YSU-AI"
SIDE = 768

tm = TrustMark(verbose=False, model_type="Q", encoding_type=TrustMark.Encoding.BCH_5)


def load(name):
    im = Image.open(os.path.join(SRC, name)).convert("RGB")
    w, h = im.size
    s = SIDE / max(w, h)
    return im.resize((round(w * s) // 8 * 8, round(h * s) // 8 * 8), Image.LANCZOS)


def bits_of(text):
    return [int(b) for ch in text.encode() for b in format(ch, "08b")]


def text_of(bits):
    out = bytearray()
    for i in range(0, len(bits) - 7, 8):
        out.append(int("".join(str(b) for b in bits[i:i + 8]), 2))
    return out.decode("latin-1")


B = bits_of(MSG)


# --- LSB: repeat the bits over the blue channel's lowest bit, read back with a majority vote ---
def lsb_embed(im):
    a = np.array(im).copy()
    flat = a[:, :, 2].reshape(-1)
    rep = np.resize(np.array(B, dtype=np.uint8), flat.size)
    flat[:] = (flat & 0xFE) | rep
    a[:, :, 2] = flat.reshape(a.shape[:2])
    return Image.fromarray(a)


def lsb_read(im):
    flat = np.array(im)[:, :, 2].reshape(-1) & 1
    n = flat.size // len(B) * len(B)
    votes = flat[:n].reshape(-1, len(B)).mean(axis=0)
    return [int(v > 0.5) for v in votes]


# --- DWT-DCT from invisible-watermark ---
def dd_embed(im):
    enc = WatermarkEncoder()
    enc.set_watermark("bytes", MSG.encode())
    bgr = enc.encode(cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR), "dwtDctSvd")
    return Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))


def dd_read(im):
    dec = WatermarkDecoder("bytes", len(B))
    raw = dec.decode(cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR), "dwtDctSvd")
    return [int(b) for byte in raw for b in format(byte, "08b")][:len(B)]


# --- TrustMark ---
def tm_embed(im):
    return tm.encode(im, MSG, MODE="text").convert("RGB")


def tm_read(im):
    text, present, _ = tm.decode(im, MODE="text")
    return bits_of((text or "").ljust(len(MSG), "\0")[:len(MSG)]) if present else None


METHODS = [("lsb", lsb_embed, lsb_read), ("dwtdct", dd_embed, dd_read), ("trustmark", tm_embed, tm_read)]


def jpeg(im, q):
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=q)
    return Image.open(io.BytesIO(buf.getvalue())).convert("RGB")


def crop(im, f):
    w, h = im.size
    return im.crop((int(w * f), int(h * f), int(w * (1 - f)), int(h * (1 - f))))


def resize(im, f):
    w, h = im.size
    return im.resize((int(w * f), int(h * f)), Image.BILINEAR)


ATTACKS = [
    ("none", lambda im: im),
    ("png", lambda im: Image.open(io.BytesIO(_png(im))).convert("RGB")),
    ("jpeg90", lambda im: jpeg(im, 90)),
    ("jpeg50", lambda im: jpeg(im, 50)),
    ("resize50", lambda im: resize(im, 0.5)),
    ("crop10", lambda im: crop(im, 0.1)),
    ("bright", lambda im: ImageEnhance.Brightness(im).enhance(1.3)),
    ("rotate3", lambda im: im.rotate(3, resample=Image.BILINEAR)),
    ("wechat", lambda im: jpeg(resize(im, 0.7), 75)),
]


def _png(im):
    buf = io.BytesIO()
    im.save(buf, "PNG")
    return buf.getvalue()


def psnr(a, b):
    d = np.asarray(a, dtype=np.float64) - np.asarray(b, dtype=np.float64)
    mse = (d ** 2).mean()
    return round(10 * np.log10(255 ** 2 / mse), 1) if mse > 0 else 99.0


result = {"message": MSG, "bits": len(B), "images": []}
for key, fname in IMAGES:
    im = load(fname)
    im.save(os.path.join(OUT, key + "_orig.jpg"), quality=92)
    entry = {"key": key, "size": im.size, "methods": {}}
    for mname, emb, read in METHODS:
        wm = emb(im)
        wm.save(os.path.join(OUT, "%s_%s.jpg" % (key, mname)), quality=90)  # display copy only; tests use the lossless image
        diff = np.abs(np.asarray(wm, dtype=np.int16) - np.asarray(im, dtype=np.int16))
        amp = np.clip(diff * 40, 0, 255).astype(np.uint8)
        Image.fromarray(amp).save(os.path.join(OUT, "%s_%s_diff.jpg" % (key, mname)), quality=85)
        rows = {}
        for aname, att in ATTACKS:
            try:
                got = read(att(wm))
            except RuntimeError:  # the image became too small for this decoder
                got = None
            if got is None:
                rows[aname] = {"found": False, "acc": None, "text": ""}
            else:
                acc = sum(int(x == y) for x, y in zip(got, B)) / len(B)
                rows[aname] = {"found": True, "acc": round(acc, 3), "text": text_of(got)}
        entry["methods"][mname] = {"psnr": psnr(im, wm), "maxdiff": int(diff.max()), "attacks": rows}
        print(key, mname, entry["methods"][mname]["psnr"], {a: (r["text"], r["acc"]) for a, r in rows.items()})
    # unwatermarked image read by each detector, to show false alarms
    entry["clean"] = {}
    for mname, _, read in METHODS:
        got = read(im)
        entry["clean"][mname] = None if got is None else {"text": text_of(got), "acc": round(sum(int(x == y) for x, y in zip(got, B)) / len(B), 3)}
    for aname, att in ATTACKS[2:]:
        att(tm_embed(im)).save(os.path.join(OUT, "%s_att_%s.jpg" % (key, aname)), quality=88)
    result["images"].append(entry)

json.dump(result, open(os.path.join(OUT, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("wrote", OUT)
