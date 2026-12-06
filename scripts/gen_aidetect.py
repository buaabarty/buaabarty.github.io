# -*- coding: utf-8 -*-
"""Precompute the AI-text detection demo (/teach/ai-intro/tools/aidetect/).

Three open-source ways to score "how AI-like" a text is:
  - GLTR (Gehrmann, Strobelt and Rush, ACL 2019 demo, Apache-2.0): the rank of each token
    under a language model; AI text is mostly top-10 tokens.
  - Fast-DetectGPT (Bao et al., ICLR 2024, MIT, https://github.com/baoguangsheng/fast-detect-gpt):
    the analytic sampling discrepancy, with one model as both reference and scorer.
  - HC3 Chinese detector (Guo et al. 2023, Hello-SimpleAI/chatgpt-detector-roberta-chinese):
    a RoBERTa classifier trained on human and ChatGPT answers.
Language model for the first two: Qwen/Qwen2.5-1.5B-Instruct (Apache-2.0), on CPU.
AI samples come from gpt-4.1-mini and deepseek-chat (keys in ~/.secrets/ai-intro-llm.env).

  python scripts/gen_aidetect.py
"""
import json
import os

import torch
from openai import OpenAI
from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "teach", "ai-intro", "tools", "aidetect", "data.json")
LM = "Qwen/Qwen2.5-1.5B-Instruct"
CLS = "Hello-SimpleAI/chatgpt-detector-roberta-chinese"
PROMPT = "写一段 200 字左右的散文，写父亲送我去外地上大学的那天。只输出正文。"
HUMAN_ESSAY = ("我与父亲不相见已二年余了，我最不能忘记的是他的背影。那年冬天，祖母死了，父亲的差使也交卸了，正是祸不单行的日子。"
               "我从北京到徐州，打算跟着父亲奔丧回家。到徐州见着父亲，看见满院狼藉的东西，又想起祖母，不禁簌簌地流下眼泪。"
               "父亲说：“事已如此，不必难过，好在天无绝人之路！”回家变卖典质，父亲还了亏空；又借钱办了丧事。"
               "这些日子，家中光景很是惨淡，一半为了丧事，一半为了父亲赋闲。")
HUMAN_LAW = ("中国是世界上历史最悠久的国家之一。中国各族人民共同创造了光辉灿烂的文化，具有光荣的革命传统。"
             "一八四〇年以后，封建的中国逐渐变成半殖民地、半封建的国家。中国人民为国家独立、民族解放和民主自由进行了前仆后继的英勇奋斗。"
             "二十世纪，中国发生了翻天覆地的伟大历史变革。")

# 国家网信办 2025 年 3 月 14 日发布的《标识办法》说明（国家机关公文），晚于 Qwen2.5 的训练数据
HUMAN_REG = ("《标识办法》明确，人工智能生成合成内容标识主要包括显式标识和隐式标识两种形式，显式标识是指在生成合成内容或者交互场景界面中添加的，"
             "以文字、声音、图形等方式呈现并可以被用户明显感知到的标识；隐式标识是指采取技术措施在生成合成内容文件数据中添加的，不易被用户明显感知到的标识。"
             "《标识办法》强调，任何组织和个人不得恶意删除、篡改、伪造、隐匿本办法规定的生成合成内容标识，不得为他人实施上述恶意行为提供工具或者服务，"
             "不得通过不正当标识手段损害他人合法权益。")

env = {}
for line in open(os.path.expanduser("~/.secrets/ai-intro-llm.env"), encoding="utf-8"):
    if "=" in line and not line.lstrip().startswith("#"):
        k, v = line.strip().split("=", 1)
        env[k] = v
oa = OpenAI(api_key=env["OPENAI_API_KEY"], base_url=env.get("OPENAI_BASE_URL") or None)
ds = OpenAI(api_key=env["DEEPSEEK_API_KEY"], base_url=env.get("DEEPSEEK_BASE_URL") or "https://api.deepseek.com")


def ask(client, model, text, temperature=0.8):
    r = client.chat.completions.create(model=model, temperature=temperature, messages=[{"role": "user", "content": text}])
    return r.choices[0].message.content.strip()


OLD = {}
if os.path.exists(OUT):  # reuse the AI texts of an earlier run, so reruns score the same passages
    OLD = {x["key"]: x["text"] for x in json.load(open(OUT, encoding="utf-8"))["samples"]}
gpt = OLD.get("gpt") or ask(oa, "gpt-4.1-mini", PROMPT)
dsk = OLD.get("deepseek") or ask(ds, "deepseek-chat", PROMPT)
lower = OLD.get("lowered") or ask(oa, "gpt-4.1-mini",
            "下面这段文字被检测出 AI 率很高。请改写得更像人写的：句子有长有短，加入具体的细节和口语，去掉排比句、对仗和结尾的总结升华，"
            "意思不变，只输出改写后的文字。\n\n" + gpt)
SAMPLES = [
    ("human_essay", "人写的散文", "朱自清《背影》开头（1925）", HUMAN_ESSAY),
    ("human_law", "人写的正式文本", "《中华人民共和国宪法》序言开头", HUMAN_LAW),
    ("human_reg", "人写的新公文", "国家网信办 2025 年 3 月发布的《标识办法》说明，模型训练时还没有这段文字", HUMAN_REG),
    ("gpt", "AI 写的散文", "gpt-4.1-mini 按同一题目生成", gpt),
    ("deepseek", "AI 写的散文", "deepseek-chat 按同一题目生成", dsk),
    ("lowered", "“降 AI 率”改写后", "让 gpt-4.1-mini 把上面 AI 散文改得更像人写的", lower),
]

tok = AutoTokenizer.from_pretrained(LM)
lm = AutoModelForCausalLM.from_pretrained(LM, torch_dtype=torch.float32)
lm.eval()
cls = pipeline("text-classification", model=CLS, tokenizer=CLS, truncation=True, max_length=512, top_k=None)


def lm_scores(text):
    ids = tok(text, return_tensors="pt", add_special_tokens=False).input_ids
    with torch.no_grad():
        logits = lm(ids).logits[0, :-1].float()
    labels = ids[0, 1:]
    lp = torch.log_softmax(logits, -1)
    p = lp.exp()
    ll = lp.gather(-1, labels[:, None])[:, 0]
    mean = (p * lp).sum(-1)
    var = (p * lp.square()).sum(-1) - mean.square()
    fdg = float((ll.sum() - mean.sum()) / var.sum().sqrt())  # Fast-DetectGPT analytic criterion
    ranks = (logits > logits.gather(-1, labels[:, None])).sum(-1) + 1
    seq = ids[0].tolist()
    pieces, prev = [], ""
    for i in range(len(seq)):
        cur = tok.decode(seq[:i + 1])
        piece = cur[len(prev):] if cur.startswith(prev) else tok.decode(seq[i:i + 1])
        prev = cur
        pieces.append([piece, 0 if i == 0 else int(ranks[i - 1])])
    r = ranks.tolist()
    n = len(r)
    bins = [sum(x <= 10 for x in r), sum(10 < x <= 100 for x in r), sum(100 < x <= 1000 for x in r), sum(x > 1000 for x in r)]
    return {"tokens": pieces, "bins": bins, "n": n, "fdg": round(fdg / n ** 0.5, 3), "ppl": round(float(torch.exp(-ll.mean())), 2)}


data = {"lm": LM, "classifier": CLS, "prompt": PROMPT, "samples": []}
for key, label, src, text in SAMPLES:
    d = lm_scores(text)
    c = {x["label"]: x["score"] for x in cls(text)[0]}
    d.update({"key": key, "label": label, "source": src, "text": text,
              "hc3": round(c.get("ChatGPT", 0.0), 3)})
    print(key, d["n"], d["bins"], "fdg", d["fdg"], "ppl", d["ppl"], "hc3", d["hc3"])
    data["samples"].append(d)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("wrote", OUT)
