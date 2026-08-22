const translations = {
  zh: {
    skipLink: "跳到主要内容",
    navLabel: "页面导航",
    backToTop: "回到顶部",
    primaryNavLabel: "主要分区",
    navWork: "项目",
    navCapabilities: "能力",
    navRepositories: "仓库",
    navAbout: "关于",
    languageLabel: "语言",
    themeToggleDark: "切换深色模式",
    themeToggleLight: "切换浅色模式",
    identityLabel: "基本信息",
    heroLocation: "上海，中国",
    heroStatus: "公开作品持续整理中",
    heroStatement: "把模型、嵌入式硬件和软件工具，做成可运行、可复查的工程项目。",
    heroContext: "上海交通大学集成电路学院 2024 级本科生。公开工作集中在硬件 AI、嵌入式系统、建模仿真和软件交付。",
    viewSelected: "查看精选项目",
    projectPreviewLabel: "项目预览",
    smartClockAlt: "智能联网时钟上位机界面",
    d2nnAlt: "D2NN Ver11r 公开复现仓库预览",
    labAlt: "上海交通大学光电智能计算实验室网站",
    signalClock: "嵌入式系统 / 智能联网时钟",
    signalD2nn: "硬件 AI / D2NN 复现",
    signalLab: "Web 交付 / 实验室网站",
    workTitle: "精选项目",
    workIntro: "优先展示有完整代码、运行说明、截图或线上版本的项目。",
    capabilitiesTitle: "能力与证据",
    capabilitiesIntro: "不是技能词云，而是技术、使用场景与公开材料之间的对应关系。",
    evidenceTableLabel: "技术能力与项目证据",
    matrixArea: "方向",
    matrixTools: "技术与方法",
    matrixEvidence: "项目证据",
    capEmbedded: "嵌入式与软硬件系统",
    capEmbeddedEvidence: "智能联网时钟、ARM 温度采集与传输、电子秤、饮水机状态机",
    capHardwareAi: "硬件 AI 与机器学习复现",
    capHardwareAiEvidence: "D2NN Ver11r、阶段归档、个人研究练习与 CPU smoke test",
    capSoftware: "软件工具与 Web 交付",
    capSoftwareEvidence: "航运工具、Excel 同步、实验室网站、在线扫雷",
    capModeling: "建模、仿真与数据处理",
    capModelingEvidence: "工程建模案例、信号处理课程项目、卡牌平衡统计",
    capAiWorkflow: "AI-assisted Development",
    capAiWorkflowEvidence: "Shuixian Skill、公开整理流程、CTF 辅助边界记录",
    repositoriesTitle: "公开仓库索引",
    repositoriesIntro: "按方向筛选、搜索项目，并在原位查看技术要点。",
    filterLabel: "按方向筛选",
    filterAll: "全部",
    filterHardwareAi: "硬件 AI",
    filterEmbedded: "嵌入式",
    filterSoftware: "软件 / Web",
    filterModeling: "建模 / 数据",
    filterOther: "其他",
    searchLabel: "搜索仓库",
    searchPlaceholder: "搜索技术、项目或仓库",
    resetFilters: "重置筛选",
    repositoryListLabel: "公开项目索引",
    aboutTitle: "补充背景",
    aboutLead: "我目前在上海交通大学集成电路学院学习，偏向通过课程、实验和公开项目建立工程能力。",
    timelineUniversity: "上海交通大学 · 集成电路学院",
    timelineUniversityText: "电路、电子技术、电磁场、信号与系统等课程和实验背景。",
    timelineCtfText: "线上赛与线下赛均获二等奖；公开复盘标注 AI 辅助边界。",
    ongoing: "持续",
    timelineOpenSource: "公开整理与技术表达",
    timelineOpenSourceText: "整理可复查代码、运行边界、实验记录和技术写作。",
    contactTitle: "从项目开始交流。",
    sourceLink: "查看本站源码 ↗",
    selectedWork: "精选项目",
    repository: "仓库",
    live: "在线",
    openRepository: "打开仓库",
    openLive: "打开在线版本",
    expand: "技术详情",
    collapse: "收起详情",
    technicalNotes: "技术要点",
    publicEvidence: "公开材料",
    selectedPrefix: "精选 / ",
    count: (shown, total) => `显示 ${shown} / ${total} 个项目`,
    emptyState: "没有匹配的项目。调整搜索词或重置筛选。",
    projectPreview: "项目预览",
    pageTitle: "陈云海 / Cyh29hao - 技术作品主页",
    pageDescription: "陈云海 / Cyh29hao 的技术作品主页，公开项目覆盖硬件 AI、嵌入式系统、MATLAB 建模仿真、Python 工具和 Web 交付。",
  },
  en: {
    skipLink: "Skip to main content",
    navLabel: "Page navigation",
    backToTop: "Back to top",
    primaryNavLabel: "Primary sections",
    navWork: "Work",
    navCapabilities: "Capabilities",
    navRepositories: "Repositories",
    navAbout: "About",
    languageLabel: "Language",
    themeToggleDark: "Switch to dark theme",
    themeToggleLight: "Switch to light theme",
    identityLabel: "Identity",
    heroLocation: "Shanghai, China",
    heroStatus: "Public work is being curated",
    heroStatement: "I turn models, embedded hardware, and software tools into runnable, reviewable engineering projects.",
    heroContext: "Undergraduate at the School of Integrated Circuits, Shanghai Jiao Tong University, class of 2024. Public work spans hardware AI, embedded systems, modeling and simulation, and software delivery.",
    viewSelected: "View selected work",
    projectPreviewLabel: "Project previews",
    smartClockAlt: "Smart Networked Clock desktop interface",
    d2nnAlt: "D2NN Ver11r reproducible archive preview",
    labAlt: "SJTU Intelligent Optoelectronic Computing Lab website",
    signalClock: "Embedded / Smart Networked Clock",
    signalD2nn: "Hardware AI / D2NN Reproduction",
    signalLab: "Web Delivery / Lab Website",
    workTitle: "Selected work",
    workIntro: "Projects with complete code, run instructions, screenshots, or a live deployment come first.",
    capabilitiesTitle: "Capabilities and evidence",
    capabilitiesIntro: "A map from technologies and use cases to public project evidence, not a keyword cloud.",
    evidenceTableLabel: "Technical capabilities and project evidence",
    matrixArea: "Area",
    matrixTools: "Technology and methods",
    matrixEvidence: "Project evidence",
    capEmbedded: "Embedded and hardware-software systems",
    capEmbeddedEvidence: "Smart clock, ARM temperature link, electronic scale, and water-dispenser state machine",
    capHardwareAi: "Hardware AI and ML reproduction",
    capHardwareAiEvidence: "D2NN Ver11r, staged archives, research practice, and CPU smoke testing",
    capSoftware: "Software tools and web delivery",
    capSoftwareEvidence: "Maritime tools, Excel sync, lab website, and online Minesweeper",
    capModeling: "Modeling, simulation, and data",
    capModelingEvidence: "Engineering modeling cases, signal processing, and card-balance statistics",
    capAiWorkflow: "AI-assisted development",
    capAiWorkflowEvidence: "Shuixian Skill, public curation workflows, and explicit CTF assistance boundaries",
    repositoriesTitle: "Public repository index",
    repositoriesIntro: "Filter by direction, search projects, and inspect technical notes in place.",
    filterLabel: "Filter by direction",
    filterAll: "All",
    filterHardwareAi: "Hardware AI",
    filterEmbedded: "Embedded",
    filterSoftware: "Software / Web",
    filterModeling: "Modeling / Data",
    filterOther: "Other",
    searchLabel: "Search repositories",
    searchPlaceholder: "Search technology, project, or repository",
    resetFilters: "Reset filters",
    repositoryListLabel: "Public project index",
    aboutTitle: "Background",
    aboutLead: "I study at the School of Integrated Circuits, Shanghai Jiao Tong University, and build engineering capability through coursework, experiments, and public projects.",
    timelineUniversity: "Shanghai Jiao Tong University · Integrated Circuits",
    timelineUniversityText: "Course and laboratory work in circuits, electronics, electromagnetic fields, signals, and systems.",
    timelineCtfText: "Second prize in both the online and offline competitions; the public review states the AI-assistance boundary.",
    ongoing: "Ongoing",
    timelineOpenSource: "Public curation and technical communication",
    timelineOpenSourceText: "Organizing reviewable code, run boundaries, experiment records, and technical writing.",
    contactTitle: "Start with the work.",
    sourceLink: "View site source ↗",
    selectedWork: "Selected work",
    repository: "Repository",
    live: "Live",
    openRepository: "Open repository",
    openLive: "Open live version",
    expand: "Technical details",
    collapse: "Hide details",
    technicalNotes: "Technical notes",
    publicEvidence: "Public evidence",
    selectedPrefix: "Selected / ",
    count: (shown, total) => `Showing ${shown} of ${total} projects`,
    emptyState: "No projects match. Change the query or reset the filters.",
    projectPreview: "project preview",
    pageTitle: "Chen Yunhai / Cyh29hao - Technical Portfolio",
    pageDescription: "Chen Yunhai / Cyh29hao's technical portfolio across hardware AI, embedded systems, MATLAB modeling and simulation, Python tools, and web delivery.",
  },
};

const categoryNames = {
  all: { zh: "全部", en: "All" },
  "ai-hardware": { zh: "硬件 AI", en: "Hardware AI" },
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
      zh: "TM4C1294/S800 智能联网时钟。板端 C 固件处理输入、显示、时间状态和串口事件；PyQt5 上位机承担配置、网络对时、天气与日程信息。",
      en: "A TM4C1294/S800 smart clock. C firmware handles input, display, time state, and serial events, while a PyQt5 host provides configuration, network time, weather, and schedule views.",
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
    image: "./assets/previews/d2nn-ver11r.png",
    tags: ["PyTorch", "Jupyter", "D2NN", "ViT", "Knowledge Distillation"],
    overview: {
      zh: "从多版 diffraction backbone 实验材料中整理出的 Ver11r 公开复现版本，聚焦 D2NN、ViT teacher/student distillation、运行环境和开源边界。",
      en: "A public Ver11r reproduction curated from several diffraction-backbone experiments, focused on D2NN, ViT teacher-student distillation, runtime setup, and open-source boundaries.",
    },
    technical: {
      zh: ["保留 notebooks、Python smoke test、CPU diagnostic、requirements 和运行指南。", "数据集、ViT 权重和 checkpoint 通过 OPEN_SOURCE_BOUNDARY 明确排除。", "VERSION 与 REPORT 说明版本来源、验证范围和本地资源要求。"],
      en: ["Includes notebooks, a Python smoke test, CPU diagnostics, requirements, and run guidance.", "Datasets, ViT weights, and checkpoints are explicitly excluded through OPEN_SOURCE_BOUNDARY.", "VERSION and REPORT document provenance, validation scope, and required local resources."],
    },
    evidence: {
      zh: "仓库包含 smoke test、CPU 诊断结果、版本记录和开源边界说明。",
      en: "The repository includes a smoke test, CPU diagnostic result, version record, and open-source boundary documentation.",
    },
  },
  {
    name: "The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    title: "SJTU Intelligent Optoelectronic Computing Lab Website",
    url: "https://github.com/Cyh29hao/The-SJTU-Intelligent-Optoelectronic-Computing-Lab",
    liveUrl: "https://opticompt-lab.sjtu.edu.cn",
    category: "ai-hardware",
    featured: 3,
    image: "./assets/previews/lab-site.png",
    tags: ["Website", "Deployment", "Responsive UI", "Content Structure"],
    overview: {
      zh: "上海交通大学光电智能计算实验室的公开网站，呈现实验室方向、论文、新闻和成员信息，并承担真实对外展示用途。",
      en: "The public website for SJTU's Intelligent Optoelectronic Computing Lab, presenting research directions, publications, news, and members for real external communication.",
    },
    technical: {
      zh: ["首页围绕光电 AI 芯片、光子 AI 加速和光子芯片设计组织信息。", "页面包含导航、语言入口、论文、成员和新闻模块。", "重点在稳定访问、响应式信息结构和后续维护。"],
      en: ["The home page structures content around optoelectronic AI chips, photonic AI acceleration, and photonic chip design.", "The interface includes navigation, language access, publications, members, and news.", "The delivery emphasizes stable access, responsive information architecture, and maintainability."],
    },
    evidence: {
      zh: "线上站点可直接访问，公开仓库保留页面源码和部署材料。",
      en: "The live site is directly accessible, and the public repository retains source and deployment material.",
    },
  },
  {
    name: "Static-Online-Minesweeper-Game",
    title: "Static Online Minesweeper Game",
    url: "https://github.com/Cyh29hao/Static-Online-Minesweeper-Game",
    liveUrl: "https://cyh29hao.github.io/Static-Online-Minesweeper-Game/",
    category: "software",
    featured: 4,
    image: "./assets/previews/minesweeper.png",
    tags: ["HTML", "JavaScript", "Game Logic", "GitHub Pages", "Supabase"],
    overview: {
      zh: "静态在线扫雷逻辑题。玩家根据给定数字线索标记雷和安全格，核心玩法无需后端即可运行。",
      en: "A static online Minesweeper logic puzzle. Players mark mines and safe cells from fixed number clues, and the core game runs without a backend.",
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
    overview: { zh: "面向航运服务流程的本地桌面自动化工作台，覆盖文档、通关、船期、表格同步和业务包机制。", en: "A local desktop automation workbench for maritime-service workflows, covering documents, customs, schedules, spreadsheet sync, and business packages." },
    technical: { zh: ["文档生成、表格同步和统一入口减少重复办公操作。", "公开代码与私密业务包分离。"], en: ["Document generation, spreadsheet synchronization, and a unified entry point reduce repetitive office work.", "Public code is separated from private business packages."] },
    evidence: { zh: "仓库包含桌面工具源码、说明和公开边界。", en: "The repository includes desktop-tool source, documentation, and public-scope boundaries." },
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
const filterButtons = [...document.querySelectorAll(".filter-button")];
const languageButtons = [...document.querySelectorAll("[data-language]")];
const themeToggle = document.querySelector("#themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

let activeLanguage = localStorage.getItem("portfolio-language") || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
let activeFilter = "all";
let expandedProject = "";

function t(key) {
  return translations[activeLanguage][key];
}

function localized(value) {
  return value[activeLanguage];
}

function tagList(tags, className = "tag-list") {
  return `<div class="${className}">${tags.map((tag) => `<span>${tag}</span>`).join("")}</div>`;
}

function projectActions(project, context = "featured") {
  const linkClass = context === "featured" ? "project-action" : "repo-action";
  const primaryClass = context === "featured" ? "project-action-primary" : "";
  const liveClass = context === "featured" ? "project-action-live" : "repo-action-live";
  return `
    <div class="${context === "featured" ? "project-actions" : "repo-actions"}">
      <a class="${linkClass} ${primaryClass}" href="${project.url}" target="_blank" rel="noreferrer">${context === "featured" ? t("openRepository") : t("repository")} <span aria-hidden="true">↗</span></a>
      ${project.liveUrl ? `<a class="${linkClass} ${liveClass}" href="${project.liveUrl}" target="_blank" rel="noreferrer">${context === "featured" ? t("openLive") : t("live")} <span aria-hidden="true">↗</span></a>` : ""}
    </div>
  `;
}

function renderFeaturedProjects() {
  const featured = projects.filter((project) => project.featured).sort((a, b) => a.featured - b.featured);
  featuredContainer.innerHTML = featured
    .map(
      (project) => `
        <article class="case-study">
          <span class="case-number">${String(project.featured).padStart(2, "0")}</span>
          <figure class="case-media">
            <img src="${project.image}" alt="${project.title} ${t("projectPreview")}" width="1280" height="720" loading="lazy" decoding="async" />
          </figure>
          <div class="case-copy">
            <span class="case-kicker">${t("selectedWork")} / ${localized(categoryNames[project.category])}</span>
            <h3>${project.title}</h3>
            <p class="case-summary">${localized(project.overview)}</p>
            <p class="case-evidence">${localized(project.evidence)}</p>
            ${tagList(project.tags)}
            ${projectActions(project)}
          </div>
        </article>
      `,
    )
    .join("");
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
  return searchable.includes(query.toLowerCase());
}

function renderProjectList() {
  const query = searchInput.value.trim();
  const shown = projects.filter((project) => projectMatches(project, query));

  if (!shown.length) {
    projectList.innerHTML = `<p class="empty-state">${t("emptyState")}</p>`;
  } else {
    projectList.innerHTML = shown
      .map((project, index) => {
        const isExpanded = expandedProject === project.name;
        return `
          <article class="repo-row">
            <span class="repo-index">${String(index + 1).padStart(2, "0")}</span>
            <div class="repo-main">
              <span class="repo-category">${project.featured ? t("selectedPrefix") : ""}${localized(categoryNames[project.category])}</span>
              <h3>${project.title}</h3>
              <p class="repo-summary">${localized(project.overview)}</p>
            </div>
            ${tagList(project.tags, "repo-tags")}
            <div class="repo-actions">
              <button class="detail-toggle" type="button" data-project="${project.name}" aria-expanded="${isExpanded}">${isExpanded ? t("collapse") : t("expand")}</button>
              <a class="repo-action" href="${project.url}" target="_blank" rel="noreferrer">${t("repository")} <span aria-hidden="true">↗</span></a>
              ${project.liveUrl ? `<a class="repo-action repo-action-live" href="${project.liveUrl}" target="_blank" rel="noreferrer">${t("live")} <span aria-hidden="true">↗</span></a>` : ""}
            </div>
            ${
              isExpanded
                ? `<div class="repo-detail">
                    <div>
                      <h4>${t("technicalNotes")}</h4>
                      <ul>${localized(project.technical).map((item) => `<li>${item}</li>`).join("")}</ul>
                    </div>
                    <div>
                      <h4>${t("publicEvidence")}</h4>
                      <p class="repo-evidence">${localized(project.evidence)}</p>
                    </div>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  projectCount.textContent = t("count")(shown.length, projects.length);
}

function applyLanguage(language) {
  activeLanguage = language;
  localStorage.setItem("portfolio-language", language);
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
  themeMeta.setAttribute("content", document.documentElement.dataset.theme === "dark" ? "#0b0d10" : "#f7f8fa");
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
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
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    expandedProject = "";
    renderProjectList();
  });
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
  expandedProject = "";
  renderProjectList();
});

resetSearch.addEventListener("click", () => {
  activeFilter = "all";
  expandedProject = "";
  searchInput.value = "";
  filterButtons.forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
  renderProjectList();
  searchInput.focus();
});

document.addEventListener(
  "error",
  (event) => {
    if (!(event.target instanceof HTMLImageElement)) return;
    event.target.style.opacity = "0.25";
    event.target.parentElement?.classList.add("image-failed");
  },
  true,
);

applyLanguage(activeLanguage);
