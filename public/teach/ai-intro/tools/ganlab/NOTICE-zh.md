GAN Lab 中文版（2026-12-08，用户：把 GAN Lab 汉化以后接进来，那个做得更完善）。

原作：GAN Lab，Minsuk Kahng、Nikhil Thorat、Polo Chau、Fernanda Viégas、Martin Wattenberg，
佐治亚理工学院与 Google Brain/PAIR，IEEE VIS 2018（TVCG 25(1), 2019），Apache-2.0。
来源：https://github.com/poloclub/ganlab 的 gh-pages 分支（构建好的静态页面），提交 7759573。

用法：
  git clone --depth 1 --branch gh-pages https://github.com/poloclub/ganlab.git <英文路径>
  C:/Python314/python.exe -I build.py <英文路径>
输出：课程网站 public/teach/ai-intro/tools/ganlab/

改动（也写进输出目录的 NOTICE-zh.md）：
1. 界面文字与提示换成中文；下方讲解文章改写成中文，5 张插图里的英文标注改成中文（make_figs.py）。
2. 去掉 Google Analytics 统计和 YouTube 视频；不加载原项目的 Firebase 点击统计（lib/logging.js 不复制）。
3. Chart.js、dialog-polyfill、Material Design Lite、Material Icons 字体改为本地文件（vendor/），不再走 cdnjs、getmdl.io、Google Fonts。
4. 顶部加一行“返回课程网站”和原作署名。
5. 损失函数选项“Log loss / LeastSq loss”在程序里兼作判断条件，保留英文，讲解里说明含义。
