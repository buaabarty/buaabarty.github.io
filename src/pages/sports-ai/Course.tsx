import { useT } from "@/i18n";

type L = { en: string; zh: string };

const course = {
  title: { en: "Sports and Artificial Intelligence", zh: "体育与人工智能" },
  meta: {
    en: "School of Physical Education, Yanshan University · Master's students in sport, year 1 · Graduate elective · 0.5 credit, 8 hours",
    zh: "燕山大学体育学院 · 体育专业硕士研究生一年级 · 研究生专业课 · 0.5 学分，8 学时",
  },
  summary: {
    en: "This course explains how today's AI works, using sports as the running example: how a model learns to judge a movement, how a camera turns a match into skeletons and passing data, why a chatbot writes a plausible but wrong training plan, and what a fitness band is really measuring. There is no code and no mathematics. In every session you test an AI system on your own body, your own data, or a chatbot, and decide when its output can be trusted.",
    zh: "本课程以体育场景为例，讲清楚今天的人工智能怎样工作：模型怎样学会判断一个动作，摄像头怎样把一场比赛变成骨架和传球数据，大模型为什么会写出像样却出错的训练计划，手环到底测了什么。不写代码，不讲数学推导。每次课都用自己的身体、自己的数据或一个大模型动手检验，学会判断 AI 的结果什么时候可信。",
  },
  when: {
    en: "Four 90-minute sessions in weeks 16 and 17: Tuesdays, periods 7–8, and Wednesdays, periods 1–2. Room 306 (multimedia), East Campus.",
    zh: "共 4 次课，每次 2 学时，第 16—17 周上课：周二 7—8 节、周三 1—2 节，地点东校区 306 多媒体教室。",
  },
  prereqs: {
    en: "None. Bring a phone or laptop with a camera; a fitness band or smartwatch helps in the last session.",
    zh: "无先修要求。请带有摄像头的手机或笔记本电脑；最后一次课有手环或智能手表的同学请戴来。",
  },
};

const sessions: { date: L; slot: L; title: L; covers: L; activity: L }[] = [
  {
    date: { en: "Tue, Dec 15", zh: "12 月 15 日 周二" }, slot: { en: "Periods 7–8", zh: "7—8 节" },
    title: { en: "Machine learning: learning to judge from data", zh: "机器学习：从数据中学会判断" },
    covers: { en: "Supervised learning, features, nearest neighbours, overfitting, testing on new people, confusion matrices, label quality, shortcut learning, and whether training load predicts injury.", zh: "监督学习、特征、k 近邻、过拟合、按人分开测试、混淆矩阵、标签质量、捷径学习，以及训练负荷能否预测伤病。" },
    activity: { en: "Train a squat classifier in the browser, then test it on someone who did not record it.", zh: "在练习页训练一个深蹲动作分类模型，再换一位没参加录制的同学测试。" },
  },
  {
    date: { en: "Wed, Dec 16", zh: "12 月 16 日 周三" }, slot: { en: "Periods 1–2", zh: "1—2 节" },
    title: { en: "Deep learning and computer vision", zh: "深度学习与计算机视觉" },
    covers: { en: "Images as numbers, layered features, pose estimation, electronic line calling, semi-automated offside, judging support in gymnastics, AI-scored rope skipping, passing networks from match data, validity, and adversarial examples.", zh: "画面是数字、逐层学特征、姿态估计、电子线审、半自动越位、体操裁判辅助、AI 跳绳评分、用比赛数据画传球网、效度三要素、对抗样本。" },
    activity: { en: "Find the conditions under which pose estimation on your own body fails.", zh: "用自己的身体测骨骼识别，找出它认不准的条件。" },
  },
  {
    date: { en: "Tue, Dec 22", zh: "12 月 22 日 周二" }, slot: { en: "Periods 7–8", zh: "7—8 节" },
    title: { en: "Large language models and generative AI", zh: "大模型与生成式 AI" },
    covers: { en: "Next-word generation, how chatbots are trained, hallucination, checking references, prompting, retrieval, diffusion models, spotting generated images, and labels on AI-generated content.", zh: "逐字生成、大模型的三个训练阶段、幻觉、逐条核实参考文献、提示词、检索增强、扩散模型、识别生成图片，以及 AI 生成内容的标识。" },
    activity: { en: "Ask for a training plan with a one-line and a full prompt, then check every claim against an authoritative source.", zh: "用一句话和写全要求两版提示词各要一份训练计划，对照权威来源逐条核查。" },
  },
  {
    date: { en: "Wed, Dec 23", zh: "12 月 23 日 周三" }, slot: { en: "Periods 1–2", zh: "1—2 节" },
    title: { en: "Agents and trustworthy AI", zh: "智能体与可信 AI" },
    covers: { en: "Agents and where they fail, wearables and validity studies, agreement plots, simulating an athlete's muscles, data privacy, accountability, fairness, AI-detection scores, and academic integrity.", zh: "智能体及其出错环节、可穿戴设备与效度研究、一致性分析、在电脑里模拟运动员的肌肉骨骼、数据隐私、问责、公平、AI 率检测与学术规范。" },
    activity: { en: "Compare a device's heart rate with a pulse you count by hand, at rest and after exercise; present your proposal idea in one minute.", zh: "静息和运动后各测一次，比较设备心率和手数脉搏；每人用 1 分钟讲结课提案的想法。" },
  },
];

const tools: { title: L; href: string; text: L }[] = [
  { title: { en: "Pose recognition practice", zh: "动作识别练习" }, href: "/teach/ai-intro/tools/pose/", text: { en: "Skeleton tracking and a movement classifier that run entirely in your browser.", zh: "骨骼识别和动作分类，全部在浏览器里运行，画面不上传。" } },
  { title: { en: "A muscle-driven arm", zh: "肌肉驱动的手臂" }, href: "/teach/ai-intro/tools/musclearm/", text: { en: "Move a simulated arm with four muscles that can only pull.", zh: "用四块只能拉、不能推的肌肉驱动一条模拟手臂。" } },
  { title: { en: "MuJoCo physics simulation", zh: "MuJoCo 物理仿真" }, href: "/teach/ai-intro/tools/mujoco/", text: { en: "Drive a muscle arm, a humanoid, a dexterous hand and a biped robot.", zh: "控制带肌肉的手臂、人体、灵巧手和双足机器人。" } },
  { title: { en: "How AI-text detectors score writing", zh: "AI 率检测是怎么算的" }, href: "/teach/ai-intro/tools/aidetect/", text: { en: "See why famous essays and formal writing can be scored as AI.", zh: "看名篇和规范的文字为什么会被判成 AI。" } },
  { title: { en: "Invisible watermarks in images", zh: "图片里的隐形水印" }, href: "/teach/ai-intro/tools/imgwm/", text: { en: "Hide a message in a picture and see which edits remove it.", zh: "往图片里藏一句话，看哪些处理会把它抹掉。" } },
];

const grading: { item: L; weight: string }[] = [
  { item: { en: "Exam: individual final proposal", zh: "考试：个人结课提案" }, weight: "50%" },
  { item: { en: "Two homework assignments", zh: "两次课后作业" }, weight: "40%" },
  { item: { en: "Participation, including the in-class evidence tasks", zh: "课堂参与（含每次课的证据小任务）" }, weight: "10%" },
];

const homeworks: { title: L; out: L; due: L; same: L; tasks: { item: L; pts: string }[]; submit: L }[] = [
  {
    title: { en: "Homework 1. Record an AI getting it wrong", zh: "作业一　录下 AI 出错的过程" },
    out: { en: "After Session 1 (Dec 15)", zh: "第 1 次课后（12 月 15 日）" },
    due: { en: "Before Session 3 (Dec 22)", zh: "第 3 次课前（12 月 22 日）" },
    same: { en: "Same as Assignment 1 of Introduction to AI, with questions from your own field.", zh: "与《人工智能概论》第 1 次作业相同，问题换成你自己专业里的。" },
    tasks: [
      { item: { en: "With DeepThink on, ask DeepSeek questions from your field until it gets one wrong. Record the screen for 1 to 3 minutes.", zh: "在 DeepSeek 打开“深度思考”后问你专业里的问题，直到它答错一题，录屏 1 到 3 分钟。" }, pts: "2" },
      { item: { en: "Show which sentence is wrong, using a textbook, guideline, rulebook or reliable news source.", zh: "用教材、指南、规则原文或权威媒体，指出它错在哪一句。" }, pts: "1" },
      { item: { en: "Ask again in a new chat and in another chatbot. Ask it why it was wrong and judge whether the explanation holds.", zh: "新开对话再问一次，再换一个 AI 问同一题；让它解释为什么错，判断解释是否可信。" }, pts: "2" },
    ],
    submit: { en: "Video, source screenshot, two chat links, and an analysis of at most 200 characters. Keep this question for Homework 2.", zh: "视频、来源截图、两段对话链接和不超过 200 字的分析。这道错题请留好，作业二还要用。" },
  },
  {
    title: { en: "Homework 2. Fix the prompt so the AI gets it right", zh: "作业二　改提示词，让 AI 做对" },
    out: { en: "After Session 3 (Dec 22)", zh: "第 3 次课后（12 月 22 日）" },
    due: { en: "Dec 29", zh: "12 月 29 日前" },
    same: { en: "Same as Assignment 5 of Introduction to AI.", zh: "与《人工智能概论》第 5 次作业相同。" },
    tasks: [
      { item: { en: "With DeepThink off, ask for an introduction to your sport in exactly 50 Chinese characters. Count them yourself and refine the prompt for at least three rounds.", zh: "关掉深度思考，让它写正好 50 个汉字的运动专项介绍，自己数字数，至少改 3 轮提示词。" }, pts: "2" },
      { item: { en: "Turn DeepThink on and try again. Explain, from next-word generation, why it miscounts.", zh: "打开深度思考再写一次，用“逐字生成”解释它为什么数不准。" }, pts: "1" },
      { item: { en: "Take the question it got wrong in Homework 1 and refine the prompt for at least three rounds until it is right, without writing the answer into the prompt.", zh: "拿出作业一的错题，改提示词至少 3 轮让它答对，提示词里不能直接写答案。" }, pts: "2" },
    ],
    submit: { en: "Each round's prompt and result, chat links, and your analysis. If it never gets it right, say whether this kind of error needs sources, web search, or a human check; that loses no points.", zh: "每轮的提示词与结果、对话链接和分析。改不好也照实写，说明这类错要靠给资料、联网，还是只能由人核查，不扣分。" },
  },
];

const proposal: { item: L; points: string; look: L }[] = [
  { item: { en: "Problem and evidence", zh: "问题与证据" }, points: "15", look: { en: "A real problem from your research area, with at least one piece of evidence others can check.", zh: "来自你研究方向的真实问题，至少一条别人能核实的证据。" } },
  { item: { en: "AI approach", zh: "AI 方案" }, points: "20", look: { en: "Which kind of AI fits and exactly how you would use it.", zh: "选哪类 AI 合适，具体怎样用。" } },
  { item: { en: "Risks and limits", zh: "风险与不适用的情况" }, points: "15", look: { en: "Which people and situations it may fail for, and what happens when it does.", zh: "对什么人、在什么场景下会出错，错了会怎样。" } },
];

const topics: L[] = [
  { en: "Collecting sports data from video, wearables and GPS vests", zh: "运动数据采集：视频、手环、GPS 背心采到的数据准不准、能做什么" },
  { en: "Movement and tactics: correcting technique, analysing passing and running", zh: "动作与技战术：纠正技术动作，分析传球和跑动" },
  { en: "Automated judging and scoring, and how to check and appeal it", zh: "智能裁判与评分：怎样检验，出错怎样申诉" },
  { en: "Training load and injury risk", zh: "训练负荷与伤病风险" },
  { en: "Venues and public fitness", zh: "场馆运营与大众健身" },
  { en: "AI features in PE classes, fitness tests and fitness apps", zh: "体育课、体测和健身 App 里的 AI 功能" },
];

const rules: L[] = [
  { en: "You may use AI to find ideas, explain concepts and polish language, and you must say which tool you used and where.", zh: "可以用 AI 找思路、解释概念、润色语言，须写明用了什么工具、用在哪里。" },
  { en: "Fabricating data or references, or submitting AI-written work as your own, is academic misconduct.", zh: "编造数据和参考文献、让 AI 代写后当成自己的成果提交，属于学术不端。" },
  { en: "AI-detection scores are probabilities. Keep your outline, drafts and AI conversations as evidence of your own work.", zh: "AI 率检测只是概率。请保留提纲、草稿和与 AI 的对话记录，作为自己完成的证明。" },
];

export function SportsCourse() {
  const t = useT();
  return (
    <>
      <p className="course-crumb">
        <a href="/teach.html">{t({ en: "Teaching", zh: "教学" })}</a>
      </p>
      <h1>{t(course.title)}</h1>
      <p className="course-meta">{t(course.meta)}</p>

      <section aria-labelledby="about">
        <h2 id="about">{t({ en: "About this course", zh: "课程简介" })}</h2>
        <p>{t(course.summary)}</p>
        <p>{t(course.when)}</p>
        <p>{t({ en: "The four sessions follow the same sequence as the undergraduate course ", zh: "四次课的主线与本科课程" })}<a href="/teach/ai-intro/">{t({ en: "Introduction to Artificial Intelligence", zh: "《人工智能概论》" })}</a>{t({ en: ", and every hands-on task uses the same four questions: what you conclude, how you checked, your evidence, and when the conclusion stops holding.", zh: "一致，每次的动手任务都用同样的四个问题来写：你的判断、你怎么检验的、你的证据、结论在什么情况下不成立。" })}</p>
      </section>

      <section aria-labelledby="schedule">
        <h2 id="schedule">{t({ en: "Schedule", zh: "日程" })}</h2>
        <table className="course-table">
          <thead>
            <tr>
              <th scope="col">{t({ en: "When", zh: "时间" })}</th>
              <th scope="col">{t({ en: "Session", zh: "内容" })}</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s, i) => (
              <tr key={s.date.en}>
                <td className="course-when">
                  {t(s.date)}
                  <div className="course-num">{t(s.slot)}</div>
                </td>
                <td>
                  <p className="course-task-title">{t({ en: `Session ${i + 1}. `, zh: `第 ${i + 1} 次　` })}{t(s.title)}</p>
                  <p className="course-note">{t(s.covers)}</p>
                  <p className="course-note">{t({ en: "Hands-on: ", zh: "动手：" })}{t(s.activity)}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="homework">
        <h2 id="homework">{t({ en: "Homework", zh: "课后作业" })}</h2>
        <p>{t({ en: "Each assignment is scored out of 5 on three tasks and counts for 20% of the grade. You may use AI for ideas and explanations; counts, screenshots and analysis must be your own.", zh: "每次作业满分 5 分（三项任务按 2、1、2 分），各占总评 20%。可以用 AI 找思路、解释概念；字数、截图和分析须是你自己的。" })}</p>
        {homeworks.map((h) => (
          <div className="course-task" key={h.title.en}>
            <p className="course-task-title">{t(h.title)}<span className="course-task-note">{t(h.out)} · {t({ en: "due ", zh: "截止：" })}{t(h.due)}</span></p>
            <p className="course-note">{t(h.same)}</p>
            <ol>
              {h.tasks.map((x) => <li key={x.item.en}>{t(x.item)}{t({ en: ` (${x.pts} points)`, zh: `（${x.pts} 分）` })}</li>)}
            </ol>
            <p className="course-note">{t({ en: "Submit: ", zh: "提交：" })}{t(h.submit)}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="tools">
        <h2 id="tools">{t({ en: "Practice tools", zh: "练习工具" })}</h2>
        <ul className="plain-list">
          {tools.map((x) => (
            <li key={x.href}><a href={x.href}>{t(x.title)}</a>{t({ en: ": ", zh: "：" })}{t(x.text)}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="prereqs">
        <h2 id="prereqs">{t({ en: "Prerequisites", zh: "先修要求" })}</h2>
        <p>{t(course.prereqs)}</p>
      </section>

      <section aria-labelledby="grading">
        <h2 id="grading">{t({ en: "Grading", zh: "成绩构成" })}</h2>
        <p>{t({ en: "The course is assessed by exam. The exam is an individual one-page proposal: use AI to solve a real problem in your research area.", zh: "本课程考核方式为考试，以个人完成的一页结课提案作为考试：用 AI 解决你研究方向里的一个真实问题。" })}</p>
        <table className="course-table">
          <tbody>
            {grading.map((g) => (
              <tr key={g.item.en}>
                <th scope="row">{t(g.item)}</th>
                <td>{g.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="course-table">
          <thead>
            <tr>
              <th scope="col">{t({ en: "Proposal", zh: "提案评分" })}</th>
              <th scope="col">{t({ en: "Points", zh: "分值" })}</th>
              <th scope="col">{t({ en: "What we look for", zh: "看什么" })}</th>
            </tr>
          </thead>
          <tbody>
            {proposal.map((p) => (
              <tr key={p.item.en}>
                <th scope="row">{t(p.item)}</th>
                <td>{p.points}</td>
                <td>{t(p.look)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{t({ en: "Possible directions (not limited to these):", zh: "可以参考的选题方向（不限于这些）：" })}</p>
        <ul className="plain-list">
          {topics.map((x) => <li key={x.en}>{t(x)}</li>)}
        </ul>
      </section>

      <section aria-labelledby="ai-use">
        <h2 id="ai-use">{t({ en: "Using AI in this course", zh: "使用 AI 的规定" })}</h2>
        <ul className="plain-list">
          {rules.map((x) => <li key={x.en}>{t(x)}</li>)}
        </ul>
      </section>
    </>
  );
}
