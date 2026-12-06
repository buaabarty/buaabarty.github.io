# -*- coding: utf-8 -*-
"""Precompute the text-watermark demo (/teach/ai-intro/tools/textwm/).

Watermark: the "green list" method of Kirchenbauer et al. (ICML 2023), as built into
Hugging Face transformers (WatermarkingConfig / WatermarkDetector, Apache-2.0).
Language model: Qwen/Qwen2.5-1.5B-Instruct (Apache-2.0), run locally on CPU.
Rewrites of the watermarked text come from gpt-4.1-mini (key read from ~/.secrets/ai-intro-llm.env).

  python scripts/gen_textwm.py
"""
import json
import os

import torch
from openai import OpenAI
from transformers import AutoModelForCausalLM, AutoTokenizer, WatermarkDetector, WatermarkingConfig

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "teach", "ai-intro", "tools", "textwm", "data.json")
MODEL = "Qwen/Qwen2.5-1.5B-Instruct"
WM = dict(greenlist_ratio=0.25, bias=4.0, hashing_key=15485863, seeding_scheme="lefthash", context_width=1)
PROMPTS = [
    ("qhd", "写一段 250 字左右的短文，介绍秦皇岛的海边。只输出正文。"),
    ("ml", "用 250 字左右向大一新生解释什么是机器学习。只输出正文。"),
]
# 朱自清《背影》（1925）开头，作者 1948 年去世，已进入公有领域
HUMAN = ("我与父亲不相见已二年余了，我最不能忘记的是他的背影。那年冬天，祖母死了，父亲的差使也交卸了，正是祸不单行的日子。"
         "我从北京到徐州，打算跟着父亲奔丧回家。到徐州见着父亲，看见满院狼藉的东西，又想起祖母，不禁簌簌地流下眼泪。"
         "父亲说：“事已如此，不必难过，好在天无绝人之路！”")

env = {}
for line in open(os.path.expanduser("~/.secrets/ai-intro-llm.env"), encoding="utf-8"):
    if "=" in line and not line.lstrip().startswith("#"):
        k, v = line.strip().split("=", 1)
        env[k] = v
client = OpenAI(api_key=env["OPENAI_API_KEY"], base_url=env.get("OPENAI_BASE_URL") or None)


def rewrite(text, how):
    msg = {
        "light": "把下面这段话里大约五分之一的词换成意思相近的词，句子结构和顺序都不要变，只输出改好的文字。\n\n",
        "full": "用你自己的话把下面这段话完整改写一遍，意思不变，句子和用词都换掉，只输出改写后的文字。\n\n",
    }[how]
    r = client.chat.completions.create(model="gpt-4.1-mini", temperature=0.7, messages=[{"role": "user", "content": msg + text}])
    return r.choices[0].message.content.strip()


tok = AutoTokenizer.from_pretrained(MODEL)
model = AutoModelForCausalLM.from_pretrained(MODEL, torch_dtype=torch.float32)
model.eval()
cfg = WatermarkingConfig(**WM)
det = WatermarkDetector(model_config=model.config, device="cpu", watermarking_config=cfg, ignore_repeated_ngrams=True)


def generate(prompt, watermark, seed):
    ids = tok.apply_chat_template([{"role": "user", "content": prompt}], add_generation_prompt=True, return_tensors="pt", return_dict=True)["input_ids"]
    torch.manual_seed(seed)
    with torch.no_grad():
        out = model.generate(ids, max_new_tokens=320, do_sample=True, temperature=0.9, top_p=0.9,
                             watermarking_config=cfg if watermark else None)
    return tok.decode(out[0, ids.shape[1]:], skip_special_tokens=True).strip()


def score(text):
    ids = tok(text, return_tensors="pt", add_special_tokens=False).input_ids
    r = det(ids, z_threshold=4.0, return_dict=True)
    seq = ids[0].tolist()
    pieces, prev_text = [], ""
    for i in range(len(seq)):
        cur = tok.decode(seq[:i + 1])
        piece = cur[len(prev_text):] if cur.startswith(prev_text) else tok.decode(seq[i:i + 1])
        prev_text = cur
        if i == 0:
            g = -1
        else:
            g = int(seq[i] in det.processor._get_greenlist_ids(torch.tensor([seq[i - 1]])))
        pieces.append([piece, g])
    return {"text": text, "tokens": pieces, "n": int(r.num_tokens_scored[0]), "green": int(r.num_green_tokens[0]),
            "z": round(float(r.z_score[0]), 2), "p": float(r.p_value[0]), "flag": bool(r.prediction[0])}


data = {"model": MODEL, "config": WM, "threshold": 4.0, "samples": []}
for key, prompt in PROMPTS:
    plain = generate(prompt, False, 7)
    marked = generate(prompt, True, 7)
    light = rewrite(marked, "light")
    full = rewrite(marked, "full")
    s = {"key": key, "prompt": prompt, "versions": {
        "plain": score(plain), "marked": score(marked), "light": score(light), "full": score(full)}}
    for v, d in s["versions"].items():
        print(key, v, d["n"], d["green"], d["z"], d["flag"])
    data["samples"].append(s)
data["human"] = score(HUMAN)
print("human", data["human"]["n"], data["human"]["green"], data["human"]["z"])
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("wrote", OUT)
