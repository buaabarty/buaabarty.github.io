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
    en: "None. For Session 2, bring a laptop with the Doubao desktop app installed, or use Doubao on your phone. For Sessions 3 and 4, bring a laptop with Doubao: you write the final proposal in class. A fitness band or smartwatch helps in the last session.",
    zh: "无先修要求。第 2 次课请带笔记本电脑并提前安装豆包电脑版，没有电脑的用手机上的豆包；第 3、4 次课请带笔记本电脑并打开豆包，课上写结课提案；最后一次课有手环或智能手表的同学请戴来。",
  },
};

const sessions: { date: L; slot: L; title: L; covers: L; activity: L }[] = [
  {
    date: { en: "Tue, Dec 15", zh: "12 月 15 日 周二" }, slot: { en: "Periods 7–8", zh: "7—8 节" },
    title: { en: "The AI landscape and a first look at large language models", zh: "人工智能全景与大模型入门" },
    covers: { en: "What AI is, rules versus learning from data, a short history, how a chatbot writes one word at a time, and why it can be fluent and wrong.", zh: "什么是人工智能、人写规则与从数据学习、发展简史，大模型怎样一个字一个字写出回答，为什么说得通顺也会出错。" },
    activity: { en: "Catch a chatbot making a mistake on a question from your field.", zh: "用你专业里的问题找出大模型的一处错误。" },
  },
  {
    date: { en: "Wed, Dec 16", zh: "12 月 16 日 周三" }, slot: { en: "Periods 1–2", zh: "1—2 节" },
    title: { en: "Agents and AI safety: letting AI search, write and act for you", zh: "智能体与 AI 安全：让 AI 替你查、写、办事" },
    covers: { en: "How an agent thinks, acts and observes, where it goes wrong, how much permission to give it, prompt injection, poisoning, voice and face cloning scams, leaked keys, and cheap relay services.", zh: "智能体怎样思考、行动、观察，会在哪一步出错，权限给多少；提示词攻击、给大模型投毒、换脸拟声骗局、密钥泄露和 AI 中转站的风险。" },
    activity: { en: "Install the Doubao desktop app and work through five tasks: two prompts for a training plan checked against guidelines, references checked one by one, a multi-step task in work mode, a permission check, and a first try at Homework 2.", zh: "安装豆包电脑版，完成五项练习：两版提示词要训练计划并对照指南核查、让它列文献逐篇核实、用“工作任务”模式办一件多步的事、权限体检、试做作业二。" },
  },
  {
    date: { en: "Tue, Dec 22", zh: "12 月 22 日 周二" }, slot: { en: "Periods 7–8", zh: "7—8 节" },
    title: { en: "Images and video: recognising movement, judging, and generated pictures", zh: "图像与视频：动作识别、裁判辅助与生成图片" },
    covers: { en: "Learning from data, images as numbers, layered features, overfitting and testing on new people, pose estimation, electronic line calling and semi-automated offside, validity, adversarial examples, diffusion models, and spotting and labelling generated images and video.", zh: "从数据学习、画面是数字、逐层学特征、过拟合与换人测试、姿态估计、电子线审与半自动越位、效度三要素、对抗样本、扩散模型，以及识别和标识 AI 生成的图片视频。" },
    activity: { en: "Watch a network overfit; with Doubao, write the first half of your final proposal on your own topic: narrow the question, write the problem and evidence, draw a scheme figure and check it, and format the page.", zh: "看神经网络怎样过拟合；用豆包以自己的题目写出结课提案的前半份：定题、写问题和证据、画方案示意图并核查、调格式。" },
  },
  {
    date: { en: "Wed, Dec 23", zh: "12 月 23 日 周三" }, slot: { en: "Periods 1–2", zh: "1—2 节" },
    title: { en: "Body data: wearables, training load and data privacy", zh: "身体数据：手环、训练负荷与数据隐私" },
    covers: { en: "What a fitness band really measures, validity studies and agreement plots, whether training load predicts injury, simulating an athlete's muscles, who owns sports data, federated learning, accountability and fairness.", zh: "手环到底测了什么、效度研究与一致性分析、训练负荷能否预测伤病、在电脑里模拟运动员的肌肉骨骼、运动数据归谁、联邦学习、问责与公平。" },
    activity: { en: "Finish the final proposal in class (AI plan, risks, peer check) and submit it; late submissions are accepted until 23:59 the same day.", zh: "当堂写完结课提案（AI 方案、风险、同桌互查）并提交，没写完的当晚 23:59 前补交。" },
  },
];

const tools: { title: L; href: string; text: L }[] = [
  { title: { en: "Pose recognition practice", zh: "动作识别练习" }, href: "/teach/ai-intro/tools/pose/?c=sports", text: { en: "Skeleton tracking and a movement classifier that run entirely in your browser.", zh: "骨骼识别和动作分类，全部在浏览器里运行，画面不上传。" } },
  { title: { en: "Neural network practice", zh: "神经网络练习" }, href: "/teach/ai-intro/tools/nn/?c=sports", text: { en: "Train a small network in the browser and watch training and test loss.", zh: "在浏览器里训练一个小网络，看训练损失和测试损失怎样变化。" } },
  { title: { en: "A muscle-driven arm", zh: "肌肉驱动的手臂" }, href: "/teach/ai-intro/tools/musclearm/?c=sports", text: { en: "Move a simulated arm with four muscles that can only pull.", zh: "用四块只能拉、不能推的肌肉驱动一条模拟手臂。" } },
  { title: { en: "MuJoCo physics simulation", zh: "MuJoCo 物理仿真" }, href: "/teach/ai-intro/tools/mujoco/?c=sports", text: { en: "Drive a muscle arm, a humanoid, a dexterous hand and a biped robot.", zh: "控制带肌肉的手臂、人体、灵巧手和双足机器人。" } },
{ title: { en: "Replay an agent's steps", zh: "智能体执行链回放" }, href: "/teach/ai-intro/tools/agenttrace/?c=sports", text: { en: "Real records of two language models doing multi-step tasks with tools. Find the step where each run went wrong.", zh: "两个真实大语言模型带工具做多步任务的完整记录，一轮一轮找出错在哪一步。" } },
{ title: { en: "Adversarial examples", zh: "对抗样本：改几个像素，模型就认错" }, href: "/teach/ai-intro/tools/advex/?c=sports", text: { en: "Change a photo step by step, invisibly, until an image classifier sees something else.", zh: "把照片一步步改动，人眼看不出，图像分类模型却认成了别的东西。" } },
  { title: { en: "How AI-text detectors score writing", zh: "AI 率检测是怎么算的" }, href: "/teach/ai-intro/tools/aidetect/?c=sports", text: { en: "See why famous essays and formal writing can be scored as AI.", zh: "看名篇和规范的文字为什么会被判成 AI。" } },
  { title: { en: "Invisible watermarks in images", zh: "图片里的隐形水印" }, href: "/teach/ai-intro/tools/imgwm/?c=sports", text: { en: "Hide a message in a picture and see which edits remove it.", zh: "往图片里藏一句话，看哪些处理会把它抹掉。" } },
];

const grading: { item: L; weight: string }[] = [
  { item: { en: "Exam: individual final proposal", zh: "考试：个人结课提案" }, weight: "60%" },
  { item: { en: "Three homework assignments", zh: "三次课后作业" }, weight: "30%" },
  { item: { en: "Participation, including sign-in questions and in-class evidence tasks", zh: "课堂参与（含签到小测和每次课的证据小任务）" }, weight: "10%" },
];

const homeworks: { title: L; out: L; due: L; tasks: { item: L; pts: string }[]; submit: L }[] = [
  {
    title: { en: "Homework 1. Record an AI getting it wrong", zh: "作业一　录下 AI 出错的过程" },
    out: { en: "After Session 1 (Dec 15)", zh: "第 1 次课后（12 月 15 日）" },
    due: { en: "Before Session 3 (Dec 22)", zh: "第 3 次课前（12 月 22 日）" },
    tasks: [
      { item: { en: "With DeepThink on, ask DeepSeek questions from your field until it gets one wrong. Record the screen for 1 to 3 minutes.", zh: "在 DeepSeek 打开“深度思考”后问你专业里的问题，直到它答错一题，录屏 1 到 3 分钟。" }, pts: "2" },
      { item: { en: "Show which sentence is wrong, using a textbook, guideline, rulebook or reliable news source.", zh: "用教材、指南、规则原文或权威媒体，指出它错在哪一句。" }, pts: "1" },
      { item: { en: "Ask again in a new chat and in another chatbot. Ask it why it was wrong and judge whether the explanation holds.", zh: "新开对话再问一次，再换一个 AI 问同一题；让它解释为什么错，判断解释是否可信。" }, pts: "2" },
    ],
    submit: { en: "Video, source screenshot, two chat links, and an analysis of at most 200 characters. Keep this question for Homework 2.", zh: "视频、来源截图、两段对话链接和不超过 200 字的分析。这道错题请留好，作业二还要用。" },
  },
  {
    title: { en: "Homework 2. Thirty characters, ten key points", zh: "作业二　30 个字，命中 10 个要点" },
    out: { en: "After Session 2 (Dec 16)", zh: "第 2 次课后（12 月 16 日）" },
    due: { en: "Before Session 3 (Dec 22)", zh: "第 3 次课前（12 月 22 日）" },
    tasks: [
      { item: { en: "Passage: “Overfitting means a model learns its training data too rigidly, memorising even its chance features. It does very well on the training data but clearly worse on new data it has never seen, that is, it generalises poorly. It is like a student who has memorised the answers to a workbook and cannot do a new set of questions. For example, a classifier trained on phone videos to recognise squats with knee valgus scores 95% on the one person whose videos trained it, but only 60% on a new person, because it has memorised that person's build and movement habits. Trained instead on videos of 8 people of different heights and builds, it scores 85% on a new person. A change in camera angle or lighting lowers accuracy too. Common remedies are collecting more varied data, data augmentation, such as flipping the video or adjusting brightness, and regularization to limit model complexity.” Key points (★ marks the 4 pieces of key information): (1) ★ good on training data, worse on new data (2) memorises chance features (3) generalises poorly (4) the student who memorised answers (5) ★ a classifier for squats with knee valgus (6) ★ trained on one person: 95% on that person, 60% on a new person (7) ★ trained on 8 people: 85% on a new person (8) camera angle and lighting (9) data augmentation (10) regularization. With DeepThink off, in a new chat, send one prompt of at most 30 characters (punctuation not counted, no attachments, no follow-up) and count the key points hit. Accuracy = hits ÷ 10. Full marks: at least 80% with all 4 pieces of key information correct; 6 or 7 hits, or incomplete key information, earn 1 point. There is no required number of rounds: the shorter the better, and finishing is enough.", zh: "原文：“过拟合是指模型把训练数据学得太死，连其中的偶然特征也一起记住了，结果在训练数据上表现很好，换成没见过的新数据却明显变差，也就是泛化能力差。这就像一个学生只背熟了练习题的答案，换一套题就不会做。比如用手机视频训练一个识别“膝内扣深蹲”的分类器，只用一个人的视频训练时，在这个人身上准确率是95%，换一个新人只有60%，因为它记住的是这个人的体型和动作习惯；把训练视频换成8个不同身高、体型的人以后，新人身上的准确率升到85%。拍摄角度和光线变了，准确率同样会下降。常用的应对办法有收集更多样的数据、做数据增强，比如把视频左右翻转、调整亮度，以及用正则化限制模型复杂度。”要点（★ 为 4 个关键信息）：① ★ 训练数据上好、新数据上差 ② 记住了偶然特征 ③ 泛化能力差 ④ 背答案的比喻 ⑤ ★ 膝内扣深蹲分类器 ⑥ ★ 只用 1 个人训练时本人 95%、新人 60% ⑦ ★ 换成 8 个人训练后新人 85% ⑧ 拍摄角度和光线 ⑨ 数据增强 ⑩ 正则化。关掉深度思考，新开对话，只发一条不超过 30 字的提示词（标点不算，不传附件，不追加消息），数出命中几个要点。准确率＝命中要点数 ÷ 10；准确率达到 80% 且 4 个关键信息完整无误为满分，命中 6 到 7 个或关键信息不全得 1 分。轮数不限，交互越简洁越好，完成即可。" }, pts: "2" },
      { item: { en: "Send your best prompt twice more. Which key points does it get without being told, which details did it invent, and why?", zh: "最好的提示词再生成两次：哪些要点不写它也猜中，哪些细节是它编的，为什么。" }, pts: "1" },
      { item: { en: "Take the question it got wrong in Homework 1 and refine the prompt until it is right, without writing the answer into the prompt. No number of rounds is required.", zh: "拿出作业一的错题，改提示词让它答对，提示词里不能直接写答案，轮数不限。" }, pts: "2" },
    ],
    submit: { en: "Screenshots or a recording of every attempt, the final reply as text, a table of hits, chat links, and your analysis. If the mistake can never be fixed, say whether it needs sources, web search, or a human check; that loses no points.", zh: "每次尝试的截图或录屏、最终那段文字、命中统计、对话链接和分析。错题改不好也照实写，说明这类错要靠给资料、联网，还是只能由人核查，不扣分。" },
  },
  {
    title: { en: "Homework 3. Build one overfit and one underfit network", zh: "作业三　造一个过拟合、一个欠拟合" },
    out: { en: "After Session 3 (Dec 22)", zh: "第 3 次课后（12 月 22 日）" },
    due: { en: "Dec 29", zh: "12 月 29 日前" },
    tasks: [
      { item: { en: "In the neural network practice page, design the data, noise and network yourself so that training loss is low and test loss is clearly higher.", zh: "在神经网络练习页自己设计数据、噪声和网络，造出训练损失很低、测试损失明显更高的过拟合。" }, pts: "2" },
      { item: { en: "Build another one where neither training nor test loss comes down, and explain why.", zh: "再造一个训练损失和测试损失都降不下来的欠拟合，说明原因。" }, pts: "2" },
      { item: { en: "Pick one and fix it by changing a single setting. Show before and after.", zh: "任选一个，只改一个设置把它治好，交前后对比截图。" }, pts: "1" },
    ],
    submit: { en: "Screenshots that show both loss curves and every setting, with each example run at least twice.", zh: "截图要看得清两条损失曲线和全部设置，每个例子至少跑两次。" },
  },
];

const proposal: { item: L; points: string; look: L }[] = [
  { item: { en: "Problem and evidence", zh: "问题与证据" }, points: "20", look: { en: "A real problem from your research area, with at least one piece of evidence others can check.", zh: "来自你研究方向的真实问题，至少一条别人能核实的证据。" } },
  { item: { en: "AI approach", zh: "AI 方案" }, points: "25", look: { en: "Which kind of AI fits and exactly how you would use it.", zh: "选哪类 AI 合适，具体怎样用。" } },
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
        <p>{t({ en: "Every hands-on task uses the same four questions: what you conclude, how you checked, your evidence, and when the conclusion stops holding.", zh: "每次的动手任务都用同样的四个问题来写：你的判断、你怎么检验的、你的证据、结论在什么情况下不成立。" })}</p>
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
        <p>{t({ en: "There are three assignments after Sessions 1 to 3; after Session 4 you write the final proposal. Each assignment is scored out of 5 on three tasks and counts for 10% of the grade. You may use AI for ideas and explanations; counts, screenshots and analysis must be your own.", zh: "第 1—3 次课后各一次作业，第 4 次课后写结课提案。每次作业满分 5 分，各占总评 10%。可以用 AI 找思路、解释概念；计数、截图和分析须是你自己的。" })}</p>
        {homeworks.map((h) => (
          <div className="course-task" key={h.title.en}>
            <p className="course-task-title">{t(h.title)}<span className="course-task-note">{t(h.out)} · {t({ en: "due ", zh: "截止：" })}{t(h.due)}</span></p>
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
