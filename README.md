# GVC · Portfolio

[中文](#中文) · [English](#english)

## 中文

这是我的 GitHub 个人主页源码：

- [个人主页](https://cyh29hao.github.io/)
- [光电智能计算实验室网站](https://opticompt-lab.sjtu.edu.cn)
- [在线扫雷](https://cyh29hao.github.io/Static-Online-Minesweeper-Game/)
- [GitHub](https://github.com/Cyh29hao)

我关注光电计算、机器学习和软硬件系统，并把相关技术汇报和项目整理在这里。

主页先展示近期的三次技术汇报，再介绍精选工程与研究。项目档案可以展开、筛选、搜索，也可随机打开一个项目。访客可以直接跳到汇报区，或观看九段个人导览。语言和主题选择保存在浏览器本地。2026 年末项目档案收录 21 个公开项目；支持多个关键词联合搜索，展开条目后可查看对应仓库中的证据。

网站使用原生 HTML、CSS 和 JavaScript，发布在 GitHub Pages。项目说明以对应仓库的公开内容为准；不适合公开的数据、权重或业务材料不会放进本站。

## English

This repository contains the source for my GitHub homepage:

- [Personal site](https://cyh29hao.github.io/)
- [Intelligent Optoelectronic Computing Lab](https://opticompt-lab.sjtu.edu.cn)
- [Online Minesweeper](https://cyh29hao.github.io/Static-Online-Minesweeper-Game/)
- [GitHub](https://github.com/Cyh29hao)

My work centers on optoelectronic computing, machine learning, and hardware–software systems.

The home page opens with three selected presentations followed by featured engineering and research. You can expand, filter, search, or randomly explore the curated archive. The nine-scene introduction is optional, with a shortcut to the presentations. Language and theme preferences stay in the browser. The December archive contains 21 public projects, supports multi-keyword search, and displays the evidence available in each repository.

It is plain HTML, CSS, and JavaScript hosted on GitHub Pages. Project descriptions follow the public material in each repository; datasets, weights, or business material that should remain private are not included.

## 汇报预览图 / Presentation previews

- [D²NN v1.0.0](https://github.com/Cyh29hao/d2nn-ml-paper-presentation/releases/tag/v1.0.0) · 公开演示第 5 页的自绘导览图 / Original overview diagram from public slide 5.
- [AI Agents in LLM R&D](https://github.com/Cyh29hao/ai-agent-rnd-course-project/blob/c56c80e5949028435d4f7cdc266e5e7685a1c6e0/materials/qa/slides/05.png) · V5-11 小组汇报第 5 页 / Team slide 5.
- [Olfaction, VR & Virtual Senses](https://github.com/Cyh29hao/sjtu-olfaction-vr-2026/blob/main/release/v4/preview/narrative-summary.png) · v4 小组汇报总结图 / Team summary figure.

The lab-site case points to the [live handoff](https://opticompt-lab.sjtu.edu.cn/), the [editor documentation](https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab/blob/main/docs/jcloud-handoff.md), and the recorded [image](https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab/commit/49068cf) and [analytics](https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab/commit/dee5f1b) changes.

## Local preview

Opening `index.html` directly works. A local server is useful for testing:

```powershell
python -m http.server 8012
```

Then open `http://127.0.0.1:8012/`.

## Regression check / 回归检查

在仓库根目录运行（需要 Node.js，不依赖 npm 包）：

```sh
node scripts/verify_portfolio.mjs
```

检查项目名称是否重复、双语字段、预览图文件、多关键词搜索和类别筛选。2026-12-30 对 21 条公开项目数据通过该检查，并在 GitHub Pages 的实际浏览器页面验证双语切换、深色主题、搜索、重置和证据展开。源码测试不代替网页视觉验收。
