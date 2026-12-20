// Research topics. Each paper id must match an `id` in publications.yml.
type L = { en: string; zh: string };
export type Topic = { name: L; papers?: string[]; children?: Topic[] };

export const summary: L = {
  en: "My research uses large language models to locate, repair, and explain bugs in software and to assess software quality, while keeping the data and code involved private.",
  zh: "我的研究利用大语言模型定位、修复和解释软件缺陷，评估软件质量，同时保护其中涉及的数据与代码隐私。",
};

export const interests: L[] = [
  { en: "AI for software engineering (AI4SE)", zh: "智能化软件工程（AI4SE）" },
  { en: "Automated program repair", zh: "程序自动修复" },
  { en: "Fault localization", zh: "缺陷定位" },
  { en: "Natural language processing for code", zh: "面向代码的自然语言处理" },
];

export const topics: Topic[] = [
  {
    name: { en: "Program repair", zh: "程序修复" },
    children: [
      { name: { en: "LLM fine-tuning", zh: "大模型微调" }, papers: ["tosem25-morepair", "icse27-refine"] },
      { name: { en: "Inference optimization", zh: "推理优化" }, papers: ["icse26-input", "icse26-translate"] },
      { name: { en: "Multilingual code", zh: "多语言代码" }, papers: ["issta26-helo"] },
      { name: { en: "Programming education", zh: "编程教育" }, papers: ["issta24-cref"] },
      { name: { en: "Trustworthy AI", zh: "可信人工智能" }, papers: ["tosem25-federated"] },
      { name: { en: "Survey", zh: "综述" }, papers: ["tosem26-survey"] },
    ],
  },
  {
    name: { en: "Software defect analysis", zh: "软件缺陷分析" },
    children: [{ name: { en: "Empirical study of LLMs", zh: "大模型实证研究" }, papers: ["ijseke26-fl"] }],
  },
  {
    name: { en: "Software quality assessment", zh: "软件质量评估" },
    children: [{ name: { en: "LLM-as-a-judge", zh: "大模型评判" }, papers: ["aaai27-judge"] }],
  },
];
