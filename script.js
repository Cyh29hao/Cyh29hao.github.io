function portfolioRead(key) { try { return localStorage.getItem(key); } catch { return null; } }
function portfolioWrite(key, value) { try { localStorage.setItem(key, value); } catch {} }
const translations = {
  zh: {
    skipLink: "跳到主要内容",
    navLabel: "页面导航",
    backToTop: "回到顶部",
    primaryNavLabel: "主要分区",
    navPresentations: "汇报",
    navWork: "项目",
    navCapabilities: "能力",
    navRepositories: "仓库",
    navAbout: "关于",
    languageLabel: "语言",
    themeToggleDark: "切换深色模式",
    themeToggleLight: "切换浅色模式",
    workTitle: "精选工程与研究",
    filterLabel: "按方向筛选",
    filterAll: "全部",
    filterHardwareAi: "D2NN / 光电",
    filterEmbedded: "嵌入式",
    filterSoftware: "软件 / Web",
    filterModeling: "建模 / 数据",
    filterOther: "其他",
    searchLabel: "搜索仓库",
    searchPlaceholder: "搜索项目或技术",
    resetFilters: "重置筛选",
    repositoryListLabel: "公开项目索引",
    aboutTitle: "关于我",
    contactTitle: "联系",
    sourceLink: "本站源码 ↗",
    repository: "代码",
    live: "在线打开",
    technicalNotes: "项目里做了什么",
    projectEvidence: "仓库中可以核查的内容",
    count: (shown, total) => `显示 ${shown} / ${total} 个项目`,
    emptyState: "没有匹配的项目。调整搜索词或重置筛选。",
    projectPreview: "项目预览",
    pageTitle: "GVC",
    pageDescription: "GVC 的个人作品集，收录光电计算、机器学习与软硬件系统相关的技术汇报和项目。",
    navArchive: "档案",
    introNote: "技术与项目",
    introTitle: "你好，我是 GVC。",
    introLead: "我关注光电计算、机器学习和软硬件系统。我喜欢从数学和物理机制出发，理解新的计算方式怎样训练、实现并用在实际问题里。",
    quickLinksLabel: "常用链接",
    labWebsite: "实验室网站",
    minesweeperOnline: "在线扫雷",
    viewPresentations: "查看技术汇报",
    presentationsTitle: "精选技术汇报",
    d2nnRelease: "正式发布",
    d2nnPdfDownload: "下载 D²NN PDF",
    d2nnPptxDownload: "下载 D²NN PPTX",
    teamRepo: "小组仓库",
    d2nnTalkKind: "个人论文分享 · 机器学习课程 · 约 20 分钟",
    d2nnTalkTitle: "D²NN 全光衍射神经网络",
    d2nnTalkSummary: "我独立研读并主讲 Lin 等发表于 Science 的论文，从相位调制与自由空间传播如何实现前向计算，讲到网络训练、器件制板、原论文的实验验证与边界。",
    d2nnTalkAlt: "D²NN 课件第 5 页的自绘导览图，展示从研究动机到训练、器件和实验验证",
    d2nnPaper: "原论文 · Science 2018",
    agentTalkKind: "四人小组汇报",
    agentTalkTitle: "智能体参与大模型研发",
    agentTalkSummary: "从自动化实验出发，讨论 AI 辅助研发距离递归自我改进还有多远。组员分别整理训练、评测与迭代案例。",
    agentTalkRole: "我负责整体框架、A 段、案例取舍与合稿，承担全场主讲和统一答问。",
    agentTalkAlt: "V5-11 小组汇报自绘图，对照研发环节与持续迭代所需证据",
    olfTalkKind: "十一人小组汇报 · 总组长",
    olfTalkTitle: "气味、VR 与虚拟感官",
    olfTalkSummary: "把气味原理、嗅觉装置和虚拟现实应用串在一起，讨论虚拟感官怎样走进用户体验。各分组负责原理、装置与应用内容。",
    olfTalkRole: "我负责全场叙事与版式、分工协调及合稿审阅，主讲开场与收束，负责跨段答问。",
    olfTalkAlt: "v4 小组汇报总结图，从气味原理、装置实现到虚拟现实应用",
    archiveTitle: "精选项目档案",
    archiveIntro: "可按方向筛选，也可搜索项目名或技术。",
    toolsTitle: "用过的东西",
    toolsIntro: "这些不是熟练度排名，只是我在项目里确实用到过的工具。",
    toolsEmbedded: "嵌入式",
    toolsSoftware: "软件与网页",
    toolsModeling: "建模与实验",
    aboutBodyOne: "我的专业背景是电子科学与技术。除了光电计算与机器学习，我也做嵌入式和 AI 工程项目，从设计板端与上位机的通信，到分析智能体能参与哪些研发环节。",
    aboutBodyTwo: "我喜欢用讲解检验自己是否理解一个机制，也会把项目里可运行的代码、图表和实测记录整理进公开仓库。",
    contactText: "欢迎通过 GitHub 查看项目代码与公开讨论。",
    notes: "展开",
    hideNotes: "收起",
    featuredLabel: "重点项目",
    showMore: (remaining) => `继续看其余 ${remaining} 个`,
    showLess: "收起全部项目",
    shuffleProject: "随便看看",
  },
  en: {
    skipLink: "Skip to main content",
    navLabel: "Page navigation",
    backToTop: "Back to top",
    primaryNavLabel: "Primary sections",
    navPresentations: "Talks",
    navWork: "Projects",
    navCapabilities: "Capabilities",
    navRepositories: "Repositories",
    navAbout: "About",
    languageLabel: "Language",
    themeToggleDark: "Switch to dark theme",
    themeToggleLight: "Switch to light theme",
    workTitle: "Featured engineering and research",
    filterLabel: "Filter by direction",
    filterAll: "All",
    filterHardwareAi: "D2NN / Photonics",
    filterEmbedded: "Embedded",
    filterSoftware: "Software / Web",
    filterModeling: "Modeling / Data",
    filterOther: "Other",
    searchLabel: "Search repositories",
    searchPlaceholder: "Search projects or tools",
    resetFilters: "Reset filters",
    repositoryListLabel: "Public project index",
    aboutTitle: "About",
    contactTitle: "Contact",
    sourceLink: "Site source ↗",
    repository: "Code",
    live: "Open live",
    technicalNotes: "What I worked on",
    projectEvidence: "Evidence in the repository",
    count: (shown, total) => `Showing ${shown} of ${total} projects`,
    emptyState: "No projects match. Change the query or reset the filters.",
    projectPreview: "project preview",
    pageTitle: "GVC",
    pageDescription: "GVC’s portfolio of technical talks and projects in optoelectronic computing, machine learning, and hardware–software systems.",
    navArchive: "Archive",
    introNote: "Technology and projects",
    introTitle: "Hi, I’m GVC.",
    introLead: "I’m interested in optoelectronic computing, machine learning, and hardware–software systems, especially how computational ideas can be trained, physically realized, and applied.",
    quickLinksLabel: "Quick links",
    labWebsite: "Lab website",
    minesweeperOnline: "Minesweeper",
    viewPresentations: "View technical talks",
    presentationsTitle: "Selected presentations",
    d2nnRelease: "Release",
    d2nnPdfDownload: "Download D²NN PDF",
    d2nnPptxDownload: "Download D²NN PPTX",
    teamRepo: "Team repository",
    d2nnTalkKind: "Solo paper presentation · Machine learning course · About 20 minutes",
    d2nnTalkTitle: "D²NN — All-Optical Machine Learning Using Diffractive Deep Neural Networks",
    d2nnTalkSummary: "I read and presented the Science paper by Lin et al., tracing how phase modulation and free-space propagation implement a forward pass, then walking through training, fabrication, and the original experiments and their limits.",
    d2nnTalkAlt: "Original overview diagram on slide 5, covering the motivation, training, hardware, and experimental validation",
    d2nnPaper: "Original paper · Science 2018",
    agentTalkKind: "Four-person team presentation",
    agentTalkTitle: "AI Agents in LLM R&D",
    agentTalkSummary: "We traced the path from automated experiments toward recursive self-improvement. My teammates worked on case studies of training, evaluation, and iteration.",
    agentTalkRole: "I structured the talk, developed section A, selected and integrated cases, and led the presentation and Q&A.",
    agentTalkAlt: "Diagram from the team’s V5-11 slides comparing stages of R&D and evidence for continued iteration",
    olfTalkKind: "Eleven-person team presentation · Team lead",
    olfTalkTitle: "Olfaction, VR & Virtual Senses",
    olfTalkSummary: "We connected olfactory science, scent delivery, and VR applications to explore what virtual smell can add to an experience. Three subgroups developed the scientific, device, and application material.",
    olfTalkRole: "I led the narrative, layout, coordination, and final review, delivered the opening and closing, and fielded questions spanning sections.",
    olfTalkAlt: "Team slide summarizing olfactory science, scent delivery devices, and applications in virtual reality",
    archiveTitle: "Curated project archive",
    archiveIntro: "Filter by area, or search by project or technology.",
    toolsTitle: "Things I’ve used",
    toolsIntro: "This is not a proficiency ranking, just a list of tools I have actually used in the projects above.",
    toolsEmbedded: "Embedded",
    toolsSoftware: "Software and web",
    toolsModeling: "Modeling and experiments",
    aboutBodyOne: "My background is in electronic science and technology. Alongside optoelectronic computing and machine learning, I work on embedded and AI engineering projects, from board-to-desktop communication to examining how agents fit into real R&D workflows.",
    aboutBodyTwo: "Explaining a mechanism is how I check that I understand it. I also like to keep runnable code, figures, and test records together in my public repositories.",
    contactText: "Project code and public discussions are available on GitHub.",
    notes: "Notes",
    hideNotes: "Close",
    featuredLabel: "Featured projects",
    showMore: (remaining) => `Show ${remaining} more`,
    showLess: "Show fewer projects",
    shuffleProject: "Pick one for me",
  },
};

const categoryNames = {
  all: { zh: "全部", en: "All" },
  "ai-hardware": { zh: "D2NN / 光电", en: "D2NN / Photonics" },
  embedded: { zh: "嵌入式", en: "Embedded" },
  software: { zh: "软件 / Web", en: "Software / Web" },
  modeling: { zh: "建模 / 数据", en: "Modeling / Data" },
  other: { zh: "其他", en: "Other" },
};

const projects = [
  {
    name: "Smart-Networked-Clock-System",
    title: "Smart Networked Clock System",
    url: "https://github.com/Cyh29hao/Smart-Networked-Clock-System",
    category: "embedded",
    featured: 1,
    image: "./assets/previews/smart-clock.png",
    tags: ["C", "TM4C1294", "S800", "UART", "PyQt5", "NTP"],
    overview: {
      zh: "一套 TM4C1294/S800 智能联网时钟。板端 C 固件负责按键、显示和串口通信，PyQt5 上位机提供数字孪生、网络对时、天气和日程提醒。",
      en: "A TM4C1294/S800 smart clock. C firmware handles buttons, display, and serial communication. The PyQt5 host provides a digital twin, network time, weather, and schedule reminders.",
    },
    technical: {
      zh: ["板端固件围绕时间状态、按键事件、显示刷新和串口收发组织。", "PC 端通过串口协议与板端协同，并保留 Keil 构建与真机烧录说明。", "README 记录协议回归和 v2.2 验证结果。"],
      en: ["Firmware is organized around time state, key events, display refresh, and serial I/O.", "The desktop host coordinates with the board through a serial protocol, with Keil build and flashing instructions retained.", "The README records protocol regression and v2.2 verification results."],
    },
    evidence: {
      zh: "公开仓库包含代码、截图、构建说明、运行说明和验证记录。",
      en: "The public repository includes code, screenshots, build and run instructions, and verification records.",
    },
  },
  {
    name: "D2NN-ViT-KD-Ver11r-Reproducible",
    title: "D2NN Ver11r Reproducible Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-Ver11r-Reproducible",
    category: "ai-hardware",
    featured: 2,
    image: "./assets/previews/d2nn-ver11r.svg",
    tags: ["PyTorch", "Jupyter", "D2NN", "ViT", "Knowledge Distillation"],
    overview: {
      zh: "我的光电计算实验归档，探索用 ViT 特征蒸馏训练光学 D²NN，保留可运行 notebook、环境配置和 CPU 诊断。",
      en: "My optical computing experiments exploring ViT-to-D²NN feature distillation, with a runnable notebook, environment setup, and CPU diagnostics.",
    },
    technical: {
      zh: ["历史 v11 实验线记录的最佳准确率为 67%。随仓库公开的 CPU 小样本结果用于验证训练链路。", "仓库提供环境设置、烟测和完整实验入口，数据集与模型权重需按说明准备。"],
      en: ["The historical v11 experiment recorded a best accuracy of 67%. The included small CPU runs check the training pipeline.", "The repository includes setup, smoke tests, and the full experiment entry point. Datasets and weights are prepared separately."],
    },
    evidence: {
      zh: "仓库包含 smoke test、CPU 诊断结果、版本记录和开源边界说明。",
      en: "The repository includes a smoke test, CPU diagnostic result, version record, and open-source boundary documentation.",
    },
  },
  {
    name: "The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    title: "Intelligent Optoelectronic Computing Lab Website",
    url: "https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    liveUrl: "https://opticompt-lab.sjtu.edu.cn",
    category: "ai-hardware",
    featured: 3,
    image: "./assets/previews/lab-site.png",
    tags: ["Flask", "Responsive UI", "Editor workflow", "Web performance"],
    overview: {
      zh: "我参与开发并交接了光电智能计算实验室的网站，负责页面实现、编辑权限、素材优化及维护流程。",
      en: "I worked on and handed over the website for the Intelligent Optoelectronic Computing Lab, including page implementation, editor access, asset optimization, and maintenance workflows.",
    },
    technical: {
      zh: ["组织研究方向、论文、新闻和成员页面，并提供双语与响应式布局。", "编辑可以维护内容和素材，站点运维由管理员保留。", "优化首页图像并改进访问统计查询，已交接编辑工作流。"],
      en: ["Organizes research, publications, news, and people in a responsive bilingual site.", "Editors manage content and assets, with site operations kept under the administrator role.", "Optimized homepage images and analytics queries, then handed over the editor workflow."],
    },
    evidence: {
      zh: "v1.4.4 已上线。公开仓库记录页面实现、部署和编辑流程。",
      en: "Version 1.4.4 is live. The public repository documents the site implementation, deployment, and editor workflow.",
    },
  },
  {
    name: "Static-Online-Minesweeper-Game",
    title: "Static Online Minesweeper Game",
    url: "https://github.com/Cyh29hao/Static-Online-Minesweeper-Game",
    liveUrl: "https://cyh29hao.github.io/Static-Online-Minesweeper-Game/",
    category: "software",
    image: "./assets/previews/minesweeper.png",
    tags: ["HTML", "JavaScript", "Game Logic", "GitHub Pages", "Supabase"],
    overview: {
      zh: "一个不用安装就能玩的在线扫雷。玩家根据数字线索标记雷和安全格，核心玩法不依赖后端。",
      en: "A Minesweeper game that runs directly in the browser. Players mark mines and safe cells from the number clues, and the core game does not need a backend.",
    },
    technical: {
      zh: ["前端处理棋盘渲染、标记、计时、难度和题面切换。", "整理 45 个 puzzle，并保留 puzzle_audit.py 检查题面性质。", "Supabase 排行榜可选，localStorage 提供本地兜底。"],
      en: ["The frontend handles board rendering, marking, timing, difficulty, and puzzle selection.", "The repository contains 45 puzzles and puzzle_audit.py for puzzle checks.", "Supabase leaderboards are optional, with localStorage as a local fallback."],
    },
    evidence: {
      zh: "仓库包含页面代码、题库、审计脚本、在线部署和排行榜降级方案。",
      en: "The repository includes page code, puzzles, an audit script, live deployment, and leaderboard fallback behavior.",
    },
  },
  {
    name: "last-pixel",
    title: "Last Pixel",
    url: "https://github.com/Cyh29hao/last-pixel",
    liveUrl: "https://cyh29hao.github.io/last-pixel/",
    category: "software",
    tags: ["Browser Game", "Game Logic", "GitHub Pages"],
    overview: { zh: "浏览器里的原创 2.5D 生存游戏原型，公开版可以打完一局单人对战。", en: "An original 2.5D browser survival game prototype with a complete local single-player match." },
    technical: { zh: ["公开试玩版包含一个地图、一名玩家和 12 个电脑对手。", "当前发布范围为单人原型，多人功能已冻结。"], en: ["The public playtest has one map, a local player, and 12 bots.", "The release is a single-player prototype. Multiplayer work is frozen."] },
    evidence: { zh: "展示仓库解释构建边界，编译后的单人版可在 GitHub Pages 打开。", en: "The showcase repository documents the build scope. The compiled solo build opens on GitHub Pages." },
  },
  {
    name: "shuixian-skill",
    title: "Shuixian Skill / 水仙 Skill",
    url: "https://github.com/Cyh29hao/shuixian-skill",
    category: "software",
    tags: ["Python", "Codex Skill", "Importers", "Context Management"],
    overview: {
      zh: "围绕 Codex skill 的工具化项目，把结构化文本、聊天记录或素材整理成可配置的 self-mirror companion skill。",
      en: "A Codex skill tooling project that turns structured text, chat exports, or source material into a configurable self-mirror companion skill.",
    },
    technical: {
      zh: ["导入器、画像分析、prompt 生成、隐私边界和版本回滚落在可检查的文件结构中。", "使用 AGENTS.md、上下文继承和 Markdown 资料组织保持长任务连续性。"],
      en: ["Importers, profile analysis, prompt generation, privacy boundaries, and rollback are represented in reviewable files.", "AGENTS.md, inherited context, and Markdown sources maintain continuity across longer tasks."],
    },
    evidence: { zh: "公开仓库包含 skill 结构、脚本、模板、资产图和版本说明。", en: "The public repository includes the skill structure, scripts, templates, visual assets, and version notes." },
  },
  {
    name: "new-eight-honors-skill",
    title: "New Eight Honors / 新八荣八耻",
    url: "https://github.com/Cyh29hao/new-eight-honors-skill",
    category: "software",
    tags: ["Codex Skill", "Dot", "Agent Workflow", "Documentation"],
    overview: {
      zh: "把 AI 协作中容易重复出现的问题整理成八条务实的工作规则，供 Dot 与 Codex 按项目或对话使用。",
      en: "Eight practical collaboration rules for Dot and Codex, packaged for use within a conversation or a coding project.",
    },
    technical: {
      zh: ["从已验收的范例出发，核查事实、处理常规步骤，并通过收件人实际使用的入口完成验证。", "说明规则的安装、兼容性、偏好继承、来源与移除方式；不授予额外权限。"],
      en: ["Start from accepted examples, check facts, handle routine steps, and verify through the recipient’s real entry point.", "Document installation, compatibility, preference lifecycle, provenance and removal without adding permissions."],
    },
    evidence: { zh: "公开仓库包含中英说明、SKILL.md、安装指引与验证记录。", en: "The public repository includes bilingual documentation, SKILL.md, setup guidance and validation notes." },
  },
  {
    name: "Engineering-Modeling-and-Simulation-MATLAB-Cases",
    title: "Engineering Modeling and Simulation MATLAB Cases",
    url: "https://github.com/Cyh29hao/Engineering-Modeling-and-Simulation-MATLAB-Cases",
    category: "modeling",
    tags: ["MATLAB", "Spline", "Optimization", "Monte Carlo", "MTTF"],
    overview: {
      zh: "工程问题建模与仿真课程的两个公开案例：测量点优化和系统可靠性仿真。",
      en: "Two public engineering modeling and simulation cases covering measurement-point optimization and system reliability simulation.",
    },
    technical: {
      zh: ["Case 1 使用三次样条、遗传搜索和局部优化寻找测量点方案。", "Case 2 使用 Monte Carlo 估计可靠度和 MTTF。"],
      en: ["Case 1 uses cubic splines, genetic search, and local optimization for measurement-point placement.", "Case 2 uses Monte Carlo simulation to estimate reliability and MTTF."],
    },
    evidence: { zh: "仓库包含 MATLAB 脚本、数据、结果图和运行说明。", en: "The repository includes MATLAB scripts, data, result figures, and run instructions." },
  },
  {
    name: "smart-electronic-scale-based-on-Energia",
    title: "Smart Electronic Scale Based on Energia",
    url: "https://github.com/Cyh29hao/smart-electronic-scale-based-on-Energia",
    category: "embedded",
    tags: ["Energia", "HX711", "TimerA", "Calibration", "Filtering"],
    overview: { zh: "Energia + HX711 智能电子秤原型，覆盖称重、校准、去皮、单位切换、滤波和串口输出。", en: "An Energia and HX711 smart-scale prototype covering measurement, calibration, tare, unit switching, filtering, and serial output." },
    technical: { zh: ["HX711 读数与标定参数结合，处理称重稳定性、去皮和单位转换。", "按钮、计时器和串口日志用于交互与调试。"], en: ["HX711 readings combine with calibration parameters for stability, tare, and unit conversion.", "Buttons, timers, and serial logs support interaction and debugging."] },
    evidence: { zh: "仓库包含 Energia 代码、注释和 README。", en: "The repository includes Energia code, comments, and a README." },
  },
  {
    name: "Simple-water-dispenser-based-on-Energia",
    title: "Simple Water Dispenser Based on Energia",
    url: "https://github.com/Cyh29hao/Simple-water-dispenser-based-on-Energia",
    category: "embedded",
    tags: ["Energia", "Finite State Machine", "TimerA", "Button", "LED"],
    overview: { zh: "简易饮水机状态机项目，用按键和 LED 模拟童锁、解锁和放水流程。", en: "A finite-state-machine water-dispenser project using buttons and LEDs to simulate child lock, unlock, and dispensing flows." },
    technical: { zh: ["有限状态机拆分设备流程，状态转移与按键事件同步说明。", "TimerA 与 LED 显示用于表现流程阶段。"], en: ["A finite state machine separates device flows and documents transitions with button events.", "TimerA and LED output represent process stages."] },
    evidence: { zh: "仓库包含代码、状态图、流程图和双语说明。", en: "The repository contains code, state and flow diagrams, and bilingual documentation." },
  },
  {
    name: "ARM-based-temperature-sensing-and-transmission-project",
    title: "ARM Temperature Sensing and Transmission",
    url: "https://github.com/Cyh29hao/ARM-based-temperature-sensing-and-transmission-project",
    category: "embedded",
    tags: ["C", "ARM", "Keil", "LM75BD", "ADC", "TM1638"],
    overview: { zh: "ARM 温度采集与传输综合实验，包含双板 Keil 工程、LM75BD、ADC、显示和编码传输。", en: "An ARM temperature acquisition and transmission experiment with dual-board Keil projects, LM75BD, ADC, display, and encoded communication." },
    technical: { zh: ["温度和电压数据经过采集、显示、编码、传输和复核。", "仓库保留硬件实验和调试过程材料。"], en: ["Temperature and voltage data move through acquisition, display, encoding, transmission, and verification.", "The repository retains hardware experiment and debugging material."] },
    evidence: { zh: "仓库包含 Keil 工程、代码和实验报告材料。", en: "The repository includes Keil projects, code, and experiment report material." },
  },
  {
    name: "Signals-and-Systems-Course-Project",
    title: "Signals and Systems Course Project",
    url: "https://github.com/Cyh29hao/Signals-and-Systems-Course-Project",
    category: "modeling",
    tags: ["Python", "FFT", "Audio", "Tkinter", "Filtering"],
    overview: { zh: "围绕音频傅里叶变换、频谱可视化、低通滤波和简易人声消除整理的课程项目公开版。", en: "A public course-project edition covering audio Fourier transforms, spectrum visualization, low-pass filtering, and simple vocal removal." },
    technical: { zh: ["Python/Tkinter 提供交互界面，FFT 与滤波逻辑用于可视化和音频处理。", "公开版排除课程 PDF、原始歌曲、exe 和含学号报告。"], en: ["Python and Tkinter provide the interface, with FFT and filtering for visualization and audio processing.", "The public edition excludes course PDFs, original songs, executables, and reports containing student identifiers."] },
    evidence: { zh: "仓库包含可运行代码、demo 音频和公开边界说明。", en: "The repository includes runnable code, demo audio, and a public-scope statement." },
  },
  {
    name: "AMS-Assistant-for-Maritime-Service",
    title: "AMS Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/AMS-Assistant-for-Maritime-Service",
    category: "software",
    tags: ["Python", "Desktop Tool", "Excel", "Word", "Workflow"],
    overview: { zh: "面向航运业务的 Python 桌面工作台，支持合同生成、通关查询结果回填和工作簿同步。", en: "A Python desktop workbench for maritime workflows, with contract generation, customs-query backfill, and workbook synchronization." },
    technical: { zh: ["Windows 桌面版将公开工具与实际业务模板分开。", "船期与港区功能目前保留入口。"], en: ["The Windows desktop build keeps real business templates separate from the public tools.", "The schedule and port-area module is reserved for later work."] },
    evidence: { zh: "仓库提供源码、公开使用说明和 0.4.2 Windows 下载。", en: "The repository provides source, public-use notes, and a 0.4.2 Windows download." },
  },
  {
    name: "Mail-Sorting-Assistant-for-Maritime-Service",
    title: "Mail Sorting Assistant for Maritime Service",
    url: "https://github.com/Cyh29hao/Mail-Sorting-Assistant-for-Maritime-Service",
    category: "software",
    tags: ["Python", "FastAPI", "SQLite", "IMAP", "Web UI"],
    overview: { zh: "航运邮件同步、抽取和查询 MVP，使用 FastAPI、SQLite、IMAP 增量同步和网页界面。", en: "A maritime-mail synchronization, extraction, and search MVP using FastAPI, SQLite, incremental IMAP sync, and a web interface." },
    technical: { zh: ["IMAP 同步把邮件写入本地数据库，规则抽取将业务信息变成可查询字段。", "Web UI 用于搜索和查看记录。"], en: ["IMAP synchronization writes mail to a local database, and rule-based extraction turns business information into queryable fields.", "The web interface supports search and record inspection."] },
    evidence: { zh: "仓库包含服务端、数据库和界面代码。", en: "The repository includes server, database, and interface code." },
  },
  {
    name: "Automatic-Sync-Assistant-for-Excel-Files",
    title: "Automatic Sync Assistant for Excel Files",
    url: "https://github.com/Cyh29hao/Automatic-Sync-Assistant-for-Excel-Files",
    category: "software",
    tags: ["Python", "Excel", "GUI", "PyInstaller", "File Lock Retry"],
    overview: { zh: "Excel Sync Manager V1，用于源表监听、列同步、锁文件重试和打包交付。", en: "Excel Sync Manager V1 monitors source workbooks, synchronizes columns, retries file locks, and supports packaged delivery." },
    technical: { zh: ["处理 Excel/WPS 锁文件、重试和列映射。", "从脚本推进到 GUI 和 PyInstaller 打包。"], en: ["Handles Excel/WPS lock files, retries, and column mappings.", "Progressed from a script to a GUI and PyInstaller package."] },
    evidence: { zh: "仓库包含 GUI 代码、打包说明和版本记录。", en: "The repository includes GUI code, packaging instructions, and version notes." },
  },
  {
    name: "clash-royale-card-balance-statistics",
    title: "Clash Royale Card Balance Statistics",
    url: "https://github.com/Cyh29hao/clash-royale-card-balance-statistics",
    category: "modeling",
    tags: ["Python", "Selenium", "Statistics", "LaTeX", "Visualization"],
    overview: { zh: "基于 RoyaleAPI 的概率统计课程项目，报告 168 张卡牌和 39,429,252 加权 matchup 样本。", en: "A probability and statistics course project based on RoyaleAPI, reporting 168 cards and 39,429,252 weighted matchup samples." },
    technical: { zh: ["数据采集、清洗、加权统计、可视化和 LaTeX/PDF 报告形成完整流水线。", "重点在数据处理和统计表达。"], en: ["Collection, cleaning, weighted statistics, visualization, and LaTeX/PDF reporting form an end-to-end pipeline.", "The project focuses on data processing and statistical communication."] },
    evidence: { zh: "仓库包含脚本、统计结果和报告生成材料。", en: "The repository includes scripts, statistical results, and report-generation material." },
  },
  {
    name: "D2NN-ViT-KD-final",
    title: "D2NN-ViT-KD Final Archive",
    url: "https://github.com/Cyh29hao/D2NN-ViT-KD-final",
    category: "ai-hardware",
    tags: ["PyTorch", "Jupyter", "D2NN", "ViT"],
    overview: { zh: "较早的 D2NN / ViT / KD 复现打包版本，作为 Ver11r 之前的阶段归档。", en: "An earlier packaged D2NN, ViT, and knowledge-distillation reproduction retained as a stage archive before Ver11r." },
    technical: { zh: ["包含 notebooks、requirements、路径说明、缓存和报告。", "展示定位低于 Ver11r，主要记录迭代过程。"], en: ["Includes notebooks, requirements, path notes, caches, and reports.", "It ranks below Ver11r and primarily records the iteration path."] },
    evidence: { zh: "仓库保留早期归档结构和说明。", en: "The repository retains the earlier archive structure and notes." },
  },
  {
    name: "My-own-D2NN-Research-Practices",
    title: "My Own D2NN Research Practices",
    url: "https://github.com/Cyh29hao/My-own-D2NN-Research-Practices",
    category: "ai-hardware",
    tags: ["Jupyter", "D2NN", "CIFAR-10", "ViT"],
    overview: { zh: "个人 D2NN 研究练习空间，包含 D2NN/CIFAR-10、ViT、KD notebook 和设计笔记。", en: "A personal D2NN research-practice space containing D2NN/CIFAR-10, ViT, knowledge-distillation notebooks, and design notes." },
    technical: { zh: ["记录探索、对比、试错和整理过程。", "补充硬件 AI 与光学神经网络方向的学习轨迹。"], en: ["Records exploration, comparison, failed attempts, and curation.", "Supplements the learning path in hardware AI and optical neural networks."] },
    evidence: { zh: "仓库包含 notebook 和练习材料。", en: "The repository includes notebooks and practice material." },
  },
  {
    name: "SJTUCTF-2026-Experience",
    title: "SJTUCTF 2026 Experience",
    url: "https://github.com/Cyh29hao/SJTUCTF-2026-Experience",
    category: "other",
    tags: ["CTF", "Web", "Crypto", "Reverse", "Codex"],
    overview: { zh: "SJTUCTF 2026 线上赛与线下赛经历归档；两场均获二等奖，并明确记录 AI 辅助边界。", en: "An archive of SJTUCTF 2026 online and offline participation; both received second prize, with explicit AI-assistance boundaries." },
    technical: { zh: ["write-up 作为经历主线，并标注 AI 辅助范围。", "线下赛补充安全入门、Crypto/RSA 和独立解题经历。"], en: ["Write-ups form the main record and state the scope of AI assistance.", "The offline event adds security fundamentals, Crypto/RSA, and independent problem solving."] },
    evidence: { zh: "仓库整理比赛经历、write-up 和成绩说明。", en: "The repository organizes competition records, write-ups, and result notes." },
  },
  {
    name: "Public-Writing-and-AI-Notes",
    title: "Public Writing and AI Notes",
    url: "https://github.com/Cyh29hao/Public-Writing-and-AI-Notes",
    category: "other",
    tags: ["Writing", "AI Reflection", "D2NN Explainer"],
    overview: { zh: "公开写作和 AI 使用反思索引，包括对工具误差的复盘和 D2NN 科普计划。", en: "An index of public writing and reflections on AI use, including tool-error reviews and a planned D2NN explainer." },
    technical: { zh: ["补充技术表达和复盘习惯，不与工程项目同权。", "记录技术解释、工具边界和协作流程。"], en: ["Supplements technical communication and review habits without carrying the same weight as engineering projects.", "Records technical explanation, tool boundaries, and collaboration workflows."] },
    evidence: { zh: "仓库索引公开文章和计划主题。", en: "The repository indexes public articles and planned topics." },
  },
  {
    name: "Interesting-algorithms-in-my-OI-journey",
    title: "Interesting Algorithms in My OI Journey",
    url: "https://github.com/Cyh29hao/Interesting-algorithms-in-my-OI-journey",
    category: "other",
    tags: ["C++", "Algorithms", "OI"],
    overview: { zh: "高中 OI 时期的 C++ 算法旧档，写于 AI coding 之前。", en: "A C++ algorithm archive from high-school OI training, written before AI-assisted coding." },
    technical: { zh: ["保留早期算法训练和调试习惯。", "作为补充经历，权重低于当前工程项目。"], en: ["Retains evidence of early algorithm training and debugging habits.", "Presented as background rather than current engineering work."] },
    evidence: { zh: "仓库包含 C++ 算法练习旧档。", en: "The repository contains archived C++ algorithm exercises." },
  },
];

const featuredContainer = document.querySelector("#featuredProjects");
const projectList = document.querySelector("#projectList");
const projectCount = document.querySelector("#projectCount");
const searchInput = document.querySelector("#projectSearch");
const resetSearch = document.querySelector("#resetSearch");
const toggleArchive = document.querySelector("#toggleArchive");
const shuffleProject = document.querySelector("#shuffleProject");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const languageButtons = [...document.querySelectorAll("[data-language]")];
const themeToggle = document.querySelector("#themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

const savedLanguage = portfolioRead("portfolio-language");
let activeLanguage = ["zh", "en"].includes(savedLanguage) ? savedLanguage : (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
let activeFilter = "all";
let expandedProject = "";
let activeFeatured = projects.find((project) => project.featured === 1).name;
let archiveExpanded = false;

const archiveLimit = 7;

function t(key) {
  return translations[activeLanguage][key];
}

function localized(value) {
  return value[activeLanguage];
}

function tagLine(tags) {
  return `<p class="tech-line">${tags.join(" · ")}</p>`;
}

function projectActions(project) {
  return `
    <div class="project-actions">
      <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">${t("repository")} <span aria-hidden="true">↗</span></a>
      ${project.liveUrl ? `<a class="project-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">${t("live")} <span aria-hidden="true">↗</span></a>` : ""}
    </div>
  `;
}

function renderFeaturedProjects() {
  const featured = projects.filter((project) => project.featured).sort((a, b) => a.featured - b.featured);
  const activeProject = featured.find((project) => project.name === activeFeatured) || featured[0];
  const activeIndex = featured.indexOf(activeProject);
  activeFeatured = activeProject.name;

  featuredContainer.innerHTML = `
    <div class="project-spotlight">
      <div class="spotlight-tabs" role="tablist" aria-label="${t("featuredLabel")}">
        ${featured
          .map(
            (project, index) => `
              <button
                id="featured-tab-${index}"
                class="spotlight-tab"
                type="button"
                role="tab"
                data-featured-project="${project.name}"
                data-category="${project.category}"
                aria-controls="featuredPanel"
                aria-selected="${project.name === activeProject.name}"
                tabindex="${project.name === activeProject.name ? "0" : "-1"}"
              >
                <span>${localized(categoryNames[project.category])}</span>
                <strong>${project.title}</strong>
              </button>
            `,
          )
          .join("")}
      </div>

      <article
        id="featuredPanel"
        class="spotlight-panel"
        role="tabpanel"
        aria-labelledby="featured-tab-${activeIndex}"
        data-category="${activeProject.category}"
      >
        <a class="project-media spotlight-media" href="${activeProject.liveUrl || activeProject.url}" target="_blank" rel="noreferrer" aria-label="${activeProject.title}">
          <img src="${activeProject.image}" alt="${activeProject.title} ${t("projectPreview")}" width="1280" height="720" decoding="async" />
        </a>
        <div class="project-copy spotlight-copy">
          <span class="project-kind">${localized(categoryNames[activeProject.category])}</span>
          <h3>${activeProject.title}</h3>
          <p class="project-summary">${localized(activeProject.overview)}</p>
          ${tagLine(activeProject.tags)}
          ${projectActions(activeProject)}
        </div>
      </article>
    </div>
  `;
}

function projectMatches(project, query) {
  if (activeFilter !== "all" && project.category !== activeFilter) return false;
  if (!query) return true;
  const searchable = [
    project.name,
    project.title,
    ...project.tags,
    project.overview.zh,
    project.overview.en,
    project.evidence.zh,
    project.evidence.en,
    ...project.technical.zh,
    ...project.technical.en,
  ]
    .join(" ")
    .toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((term) => searchable.includes(term));
}

function renderProjectList() {
  const query = searchInput.value.trim();
  const matched = projects.filter((project) => projectMatches(project, query));
  const isCompact = activeFilter === "all" && !query && !archiveExpanded;
  const shown = isCompact ? matched.slice(0, archiveLimit) : matched;

  if (!shown.length) {
    projectList.innerHTML = `<p class="empty-state">${t("emptyState")}</p>`;
  } else {
    projectList.innerHTML = shown
      .map((project) => {
        const isExpanded = expandedProject === project.name;
        return `
          <article class="project-row repo-row" data-project-row data-project-name="${project.name}">
            <span class="project-row-category">${localized(categoryNames[project.category])}</span>
            <div class="project-row-main">
              <h3>${project.title}</h3>
              <p class="project-row-summary">${localized(project.overview)}</p>
            </div>
            <div class="row-actions">
              <button class="detail-toggle" type="button" data-project="${project.name}" data-project-detail aria-expanded="${isExpanded}">${isExpanded ? t("hideNotes") : t("notes")}</button>
              <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">${t("repository")} <span aria-hidden="true">↗</span></a>
              ${project.liveUrl ? `<a class="project-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">${t("live")} <span aria-hidden="true">↗</span></a>` : ""}
            </div>
            ${
              isExpanded
                ? `<div class="project-detail">
                    <h4>${t("technicalNotes")}</h4>
                    <ul>${localized(project.technical).map((item) => `<li>${item}</li>`).join("")}</ul>
                    <p class="project-evidence"><strong>${t("projectEvidence")}${activeLanguage === "zh" ? "：" : ":"}</strong> ${localized(project.evidence)}</p>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  projectCount.textContent = t("count")(shown.length, projects.length);
  const canToggleArchive = activeFilter === "all" && !query && matched.length > archiveLimit;
  toggleArchive.hidden = !canToggleArchive;
  toggleArchive.setAttribute("aria-expanded", String(archiveExpanded));
  toggleArchive.textContent = archiveExpanded ? t("showLess") : t("showMore")(matched.length - archiveLimit);
}

function selectFeaturedProject(projectName, shouldFocus = false) {
  activeFeatured = projectName;
  renderFeaturedProjects();
  if (shouldFocus) {
    featuredContainer.querySelector(`[data-featured-project="${projectName}"]`)?.focus();
  }
}

function applyLanguage(language) {
  activeLanguage = language;
  portfolioWrite("portfolio-language", language);
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = t("pageTitle");
  document.querySelector('meta[name="description"]').setAttribute("content", t("pageDescription"));

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.dataset.i18nAlt));
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  updateThemeLabel();
  renderFeaturedProjects();
  renderProjectList();
}

function updateThemeLabel() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", t(nextTheme === "dark" ? "themeToggleDark" : "themeToggleLight"));
  themeMeta.setAttribute("content", document.documentElement.dataset.theme === "dark" ? "#171917" : "#f7f7f4");
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  portfolioWrite("portfolio-theme", theme);
  updateThemeLabel();
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    archiveExpanded = false;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    expandedProject = "";
    renderProjectList();
  });
});

featuredContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-featured-project]");
  if (!button) return;
  selectFeaturedProject(button.dataset.featuredProject, true);
});

featuredContainer.addEventListener("keydown", (event) => {
  const button = event.target.closest("[data-featured-project]");
  if (!button) return;

  const tabs = [...featuredContainer.querySelectorAll("[data-featured-project]")];
  const currentIndex = tabs.indexOf(button);
  let nextIndex;

  if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
  if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  if (event.key === "Home") nextIndex = 0;
  if (event.key === "End") nextIndex = tabs.length - 1;
  if (nextIndex === undefined) return;

  event.preventDefault();
  selectFeaturedProject(tabs[nextIndex].dataset.featuredProject, true);
});

projectList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  expandedProject = expandedProject === button.dataset.project ? "" : button.dataset.project;
  renderProjectList();
  const updatedButton = projectList.querySelector(`[data-project="${button.dataset.project}"]`);
  updatedButton?.focus();
});

searchInput.addEventListener("input", () => {
  archiveExpanded = false;
  expandedProject = "";
  renderProjectList();
});

resetSearch.addEventListener("click", () => {
  activeFilter = "all";
  archiveExpanded = false;
  expandedProject = "";
  searchInput.value = "";
  filterButtons.forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
  renderProjectList();
  searchInput.focus();
});

toggleArchive.addEventListener("click", () => {
  archiveExpanded = !archiveExpanded;
  expandedProject = "";
  renderProjectList();
  toggleArchive.focus();
});

shuffleProject.addEventListener("click", () => {
  const pickedProject = projects[Math.floor(Math.random() * projects.length)];
  activeFilter = "all";
  archiveExpanded = true;
  expandedProject = pickedProject.name;
  searchInput.value = "";
  filterButtons.forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
  renderProjectList();

  requestAnimationFrame(() => {
    const pickedRow = projectList.querySelector(`[data-project-name="${pickedProject.name}"]`);
    pickedRow?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    pickedRow?.querySelector("[data-project-detail]")?.focus({ preventScroll: true });
  });
});

applyLanguage(activeLanguage);
