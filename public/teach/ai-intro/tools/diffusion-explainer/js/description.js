// 汉化版说明文字。结构与原版 description.js 一致，另加“提示词中文对照”一节。
d3.select("#description")
    .append("div")
        .attr("id", "description-top-button-container")
        .on("click", function() {
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        })
d3.select("#description-top-button-container")
    .append("img")
        .attr("src", "icons/top.svg")
        .attr("id", "description-top-button-img")
d3.select("#description-top-button-container")
    .append("div")
        .attr("id", "description-top-button-text")
        .text("顶部")

function sec(id, title) {
    d3.select("#description").append("div").attr("id", id).attr("class", "description-sec").append("h1").text(title)
    return d3.select("#" + id)
}
function subsec(parent, id, title, gif) {
    parent.append("div").attr("id", id).attr("class", "description-subsec").append("h2").text(title)
    let s = d3.select("#" + id)
    if (gif) s.append("img").attr("class", "description-gif").attr("src", "https://poloclub.github.io/diffusion-explainer/assets/gif/" + gif)
    return s
}
function subsub(parent, id, title) {
    parent.append("div").attr("id", id).attr("class", "description-subsubsec")
    let s = d3.select("#" + id)
    s.append("div").attr("class", "description-subsubsec-title").html(title)
    return s
}
const G = 'style="color: var(--text3);"'
const tok = t => `<span class="text-vector-generator-token description-token">${t.replace("<", "&lt;").replace(">", "&gt;")}</span>`

// 什么是 Stable Diffusion
let what = sec("description-section-what", "什么是 Stable Diffusion？")
what.append("p").html(`
    Stable Diffusion 是一个文生图模型，输入一句提示词，几秒钟就能生成一张高清图片。
    比如输入 <span ${G}>a cute and adorable bunny</span>，意思是“一只可爱的小兔子”，它就会画出一只可爱的小兔子。
    点上方的“换一个提示词”，可以看看其他提示词生成的图。`)

// 提示词对照
let zh = sec("description-section-zh", "提示词中文对照")
zh.append("p").html(`Stable Diffusion 1.x 只认英文提示词，所以页面上的提示词保留英文原样。每组两句只差几个关键词，下面是中文意思，加粗的是两句不同的地方。`)
const ZH = [
    ["一只可爱的小兔子，大眼睛，抱着一束花", "<b>皮克斯动画风格</b>"],
    ["一座漂亮的城市风景", "<b>非常非常非常非常非常</b>漂亮"],
    ["一位贵妇人的文艺复兴风格肖像，手里拿着 iPhone", "<b>鲜艳、精神饱满</b>／<b>暗淡、忧伤</b>"],
    ["一只可爱的熊猫在弹吉他", "<b>在竹林里</b>"],
    ["美丽海滩水边的<b>一个菠萝</b>／<b>一棵猴面包树</b>", ""],
    ["太空里的<b>蜘蛛侠</b>／<b>小熊维尼</b>", ""],
    ["海边的一座城堡", "<b>trending on artstation</b>（艺术网站热门风格）"],
    ["一个拥有魔法、带着宇宙能量、笑容甜美的四岁小女孩，数字绘画，超写实", "<b>高度细节、清晰、杰作</b>"],
    ["一幅男孩调制魔法药水的水彩画，高度细节", "<b>奇幻风格</b>"],
    ["一个骑着机器马的赛博牛仔", "<b>原子朋克风格</b>"],
    ["宁静的冬夜", "<b>托马斯·金凯德</b>／<b>梵高</b>的画风"],
    ["一只举着胡萝卜的兔子骑士，《疯狂动物城》风格", "<b>大眼睛</b>"],
    ["一只可爱的小狗", "<b>阿尔贝·马尔凯的画风</b>"],
]
let ul = zh.append("ol")
ZH.forEach(r => ul.append("li").html(r[0] + (r[1] ? "；关键词：" + r[1] : "")))

// 工作原理
let how = sec("description-section-how-work", "Stable Diffusion 是怎样工作的？")
how.append("p").html(`
    Stable Diffusion 先把提示词变成<span style="font-style: italic">文本表示</span>，也就是概括这句话意思的一组数字。
    再用文本表示去生成<span style="font-style: italic">图像表示</span>，它是一张压缩过的“小图”，概括了提示词描述的画面。
    最后把图像表示放大还原成高清图片。`)
how.append("p").html(`
    为什么不直接生成高清图，而要多绕一步图像表示？原因是<span style="font-style: italic">省计算量</span>。
    大部分计算都在紧凑的图像表示上做，比直接在高清图上做快得多、便宜得多，画质却基本不受影响。`)
how.append("p").html(`
    图像表示一开始是一团随机噪声，经过很多步去噪，逐渐变成一张画质好、又贴合提示词的图。
    去噪步数通常设为 50 或 100，本页固定为 50 步。`)
how.append("p").html('我们把 Stable Diffusion 的生成过程分成三步：').append("ol").attr("id", "description-generation-main-steps-ol")
let ol = d3.select("#description-generation-main-steps-ol")
ol.append("li").html('<a style="font-weight: 500" href="#description-subsec-text-representation-generation">生成文本表示</a>：把提示词转换成文本向量。')
ol.append("li").html('<a style="font-weight: 500" href="#description-subsec-image-representation-refining">逐步去噪图像表示</a>：从随机噪声出发，在文本表示的引导下一点点去掉噪声，重复很多步，本页是 50 步。')
ol.append("li").html('<a style="font-weight: 500" href="#description-subsec-image-upscaling">解码放大</a>：把图像表示放大还原成高清图片。')
how.append("p").text("下面逐一细看。")

// 生成文本表示
let trg = subsec(how, "description-subsec-text-representation-generation", "生成文本表示", "trg.gif")
trg.append("p").html(`点击上方的“文本表示生成器”，可以看到提示词怎样变成文本表示，也就是概括这句话的一组向量。
    它分两步：<span style="font-style: italic">分词</span>和<span style="font-style: italic">文本编码</span>。`)
let tk = subsub(trg, "description-subsubsec-tokenizing", "1. 分词")
tk.append("p").html("分词是处理文字的常用办法，先把文字切成一个个词元，再变成数字，神经网络才能处理。")
tk.append("p").html(`Stable Diffusion 把提示词切成一串词元。比如 <span ${G}>a cute and adorable bunny</span> 会被切成
    ${tok("a")}、${tok("cute")}、${tok("and")}、${tok("adorable")} 和 ${tok("bunny")}。
    为了标出提示词的开头和结尾，还会在前后加上 ${tok("<start>")} 和 ${tok("<end>")}，
    最后得到 ${tok("<start>")}、${tok("a")}、${tok("cute")}、${tok("and")}、${tok("adorable")}、${tok("bunny")}、${tok("<end>")}。`)
tk.append("p").html(`为了方便计算，不管提示词多长，词元序列都统一成 77 个。不足 77 个就在末尾补 ${tok("<end>")}，
    超过 77 个就只保留前 77 个，后面的截掉。77 这个长度是在效果和计算量之间取的折中。`)
let te = subsub(trg, "description-subsubsec-text-encoding", "2. 文本编码")
te.append("p").html(`接着把词元序列转换成文本表示。为了让文本表示能引导画图，它必须包含和画面有关的信息。
    这一步用的是一个叫 <a href="https://openai.com/research/clip" target="_blank" rel="noopener">CLIP</a> 的神经网络。`)
te.append("p").html(`CLIP 由一个图像编码器和一个文本编码器组成，训练目标是让一张图和它的说明文字得到相近的向量。
    所以 CLIP 的文本编码器为提示词算出的文本表示，很可能带着提示词所描述画面的信息。点击上方的“文本编码器”可以看图解。`)

// 逐步去噪
let irr = subsec(how, "description-subsec-image-representation-refining", "逐步去噪图像表示", "irr.gif")
irr.append("p").html(`Stable Diffusion 要生成的图像表示，是用一组数字概括提示词所描述的高清画面。
    做法是从一团随机噪声出发，去噪很多步，让画质和贴合度一步步提高。
    调整页面上的<span style="font-style: italic;">随机种子</span>，就能换一团起始噪声。
    点击“图像表示去噪器”，可以看到每一步怎样先预测噪声、再去掉噪声。`)
let np = subsub(irr, "description-subsubsec-noise-prediction", "1. 预测噪声")
np.append("p").html("每一步，一个叫 UNet 的神经网络预测当前图像表示里的噪声。UNet 有三个输入：")
let uo = np.append("ol")
uo.append("li").html(`当前这一步的<span style="font-weight: 500;">图像表示</span>`)
uo.append("li").html(`提示词的<span style="font-weight: 500; color: var(--text3);">文本表示</span>，告诉 UNet 该去掉哪些噪声，画出的图才贴合提示词`)
uo.append("li").html(`<span style="font-weight: 500;">步数</span>，告诉 UNet 当前图像表示里还剩多少噪声`)
np.append("p").html(`也就是说，UNet 在文本表示和步数的引导下，预测出当前图像表示里<span ${G}>按提示词预测的噪声</span>。`)
np.append("p").html(`不过，即使用提示词引导预测，生成的图往往还是不够贴合提示词。
    为了加强贴合，Stable Diffusion 再预测一份<span style="color: #909090;">提示词为空时的通用噪声</span>，
    用两者相减来衡量提示词起了多大作用：`)
np.append("p").attr("class", "description-equation").html(`
    <span class="description-equation-term" style="color: var(--text3); background-color: #4d922110;">提示词的作用</span>
    <span class="description-equation-op">=</span>
    <span class="description-equation-term" style="color: var(--text3); background-color: #4d922110;">按提示词预测的噪声</span>
    <span class="description-equation-op">-</span>
    <span class="description-equation-term" style="color: #909090; background-color: #a0a0a020;">通用噪声</span>`)
np.append("p").html(`通用噪声保证画质，提示词的作用保证贴合提示词。最终的噪声是两者的加权和，权重由<span ${G}>引导强度</span>控制：`)
np.append("p").attr("class", "description-equation").html(`
    <span class="description-equation-term" style="color: #909090; background-color: #a0a0a020;">通用噪声</span>
    <span class="description-equation-op"> + </span>
    <span class="description-equation-term" style="color: var(--text3); background-color: #27641910;">引导强度</span>
    <span class="description-equation-op"> × </span>
    <span class="description-equation-term" style="color: var(--text3); background-color: #27641910;">提示词的作用</span>`)
np.append("p").html(`引导强度为 0 表示完全不管提示词，为 1 表示直接用按提示词预测的噪声。
    引导强度越大，图越贴合提示词，但太大会降低画质。在页面上改一改引导强度，看看生成的图怎样变化。`)
let nr = subsub(irr, "description-subsubsec-noise-removal", "2. 去掉噪声")
nr.append("p").html("预测出噪声后，Stable Diffusion 并不一次全部去掉，而是由一个叫调度器的算法决定这一步去掉多少。每次只去掉一小部分，图像才能一点点变清楚，最后更锐利。")
nr.append("p").html("调度器会参考总步数来做这个决定。把缩小后的噪声从当前图像表示里减掉，就得到下一步的图像表示：")
nr.append("p").attr("class", "description-equation").html(`
    <span class="description-equation-term" style="background-color: #a0a0a020;">第 <i>t</i>+1 步的图像表示</span>
    <span class="description-equation-op"> = </span>
    <span class="description-equation-term" style="background-color: #a0a0a020;">第 <i>t</i> 步的图像表示</span>
    <span class="description-equation-op"> - </span>
    <span class="description-equation-term" style="background-color: #a0a0a020;">缩小后的噪声</span>`)

// 解码放大
let up = subsec(how, "description-subsec-image-upscaling", "解码放大", "upscale.gif")
up.append("p").text("所有去噪步骤完成后，Stable Diffusion 用一个叫解码器的神经网络，把图像表示放大还原成高清图片。在文本表示引导下充分去噪的图像表示，会还原成一张贴合提示词的高清图。")

// 关键词对比
let cmp = sec("description-section-comparison", "提示词里的关键词怎样影响生成的图？")
cmp.select("h1").style("margin-bottom", "0.5em")
cmp.append("img").attr("class", "description-gif").attr("id", "rcv-expansion-gif").attr("src", "https://poloclub.github.io/diffusion-explainer/assets/gif/rcv.gif")
cmp.append("p").html(`写提示词常常要反复试。比如从 <span style="color: var(--text3); font-style: italic;">a cute bunny</span> 开始，
    反复加上、删掉 <span style="color: var(--text3); font-style: italic;">in the style of cute pixar character</span> 这样的关键词，直到得到想要的图。`)
cmp.append("p").text("所以弄清关键词怎样影响生成过程，对写提示词很有帮助。点击提示词里高亮的关键词，就能对比只差这几个词的两句提示词，看它们的生成过程有什么不同。")

// 能改什么
let ch = sec("description-section-change", "我们能改变什么？")
ch.append("p").text("在本页里，你可以通过提示词和两个参数改变生成的图：")
let hl = ch.append("ul")
hl.append("li").html("提示词：描述想要的画面。一般来说，描述越具体，图的质量越好。")
hl.append("li").html("随机种子：决定第 0 步的起始噪声。换一个种子，起始噪声就不同，生成的图也不同。")
hl.append("li").html("引导强度：生成的图贴合提示词的程度。调大会更贴合，但可能画得过于夸张。")
ch.append("p").text("此外还有一些本页没有开放的参数，比如总步数、图片尺寸和调度器的类型。")

// 实现与作者
let im = sec("description-section-implement", "这个工具是怎样实现的？")
im.append("p").html(`原版 Diffusion Explainer 用 JavaScript 和 D3.js 实现交互可视化。本页是燕山大学《人工智能概论》课程的中文版，
    界面和说明文字已翻译，分步图片仍从原站加载。原版以 MIT 许可开源：
    <a href="https://github.com/poloclub/diffusion-explainer" target="_blank" rel="noopener">github.com/poloclub/diffusion-explainer</a>。`)
let who = sec("description-section-who", "谁开发了 Diffusion Explainer？")
who.append("p").html(`Diffusion Explainer 由
    <a href="http://www.seongmin.xyz">Seongmin Lee</a>、<a href="https://bhoov.com">Ben Hoover</a>、
    <a href="http://hendrik.strobelt.com">Hendrik Strobelt</a>、<a href="https://zijie.wang">Jay Wang</a>、
    <a href="https://shengyun-peng.github.io">Anthony Peng</a>、<a href="https://www.austinpwright.com">Austin Wright</a>、
    <a href="https://www.linkedin.com/in/kevinyli/">Kevin Li</a>、<a href="https://haekyu.com">Haekyu Park</a>、
    <a href="https://alexanderyang.me">Alex Yang</a> 和 <a href="https://poloclub.github.io/polochau/">Polo Chau</a> 开发。`)
