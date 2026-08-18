// src/data/releases.js

export const releaseData = [
  {
    version: 'v1.0.2',
    date: '2026-08-20',
    releaseTime: '2026-08-20T00:00:00+08:00',
    visibleTime: '2026-08-17T00:00:00+08:00',
    downloads: {
      windows: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2.exe',
      macos: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2_macOS.dmg',
      linux: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2_Linux.tar.xz'
    },
    isLatest: true,
    available: true,
    i18n: {
      'zh-CN': {
        title: 'v1.0.2 跨平台核心更新',
        highlights: [
          '<b>全平台多架构深度适配：</b>原生支持 Windows、macOS 与 Linux 桌面环境，构建轻量级本地物理隔离沙箱。',
          '<b>Super Agent 自动化论文工坊：</b>搭载自主学术写作智能体，实现多源文献 RAG 检索、公式定理推导到标准 LaTeX 论文工程的全流程编排。',
          '<b>动态可插拔科研技能生态：</b>支持通过 GitHub 一键拉取与热插拔专业学术 Agent 技能，灵活拓展前沿领域科研工作流。',
          '<b>流式全景拓扑与交互重塑：</b>引入全景聚光灯网络拓扑与自适应视窗，带来更清晰、沉浸的科研资产管理体验。'
        ],
        fullNotes: [
          '<b>全平台生态破壁：</b>正式交付 <b>macOS 与 Linux 专属版本</b>，完成 WebKit/Gtk 渲染内核适配与跨平台 Node.js 环境探针。',
          '全新上线 <b>AI Agent Super 模式</b>，实现从论文构思、多模态图表解析到 LaTeX 源码生成的一体化深度工作流。',
          '重构资产图谱体系，升级为聚光灯交互拓扑，支持毫秒级无感知切换与关系漫游。',
          'UI 视觉美学大幅升级，首页仪表盘全面采用 <i>Modern Glassmorphism</i> 设计，彻底解决深浅色模式适配问题。',
          '优化 LaTeX 编译管线，隐藏 Windows 后台子进程黑框，并提供独立全屏阅读视窗。'
        ]
      },
      'zh-TW': {
        title: 'v1.0.2 跨平台核心更新',
        highlights: [
          '<b>全平台多架構深度適配：</b>原生支持 Windows、macOS 與 Linux 桌面環境，構建輕量級本地物理隔離沙箱。',
          '<b>Super Agent 自動化論文工坊：</b>搭載自主學術寫作智能體，實現多源文獻 RAG 檢索、公式定理推導到標準 LaTeX 論文工程的全流程編排。',
          '<b>動態可插拔科研技能生態：</b>支持通過 GitHub 一鍵拉取與熱插拔專業學術 Agent 技能，靈活拓展前沿領域科研工作流。',
          '<b>流式全景拓撲與交互重塑：</b>引入全景聚光燈網絡拓撲與自適應視窗，帶來更清晰、沉浸的科研資產管理體驗。'
        ],
        fullNotes: [
          '<b>全平台生態破壁：</b>正式交付 <b>macOS 與 Linux 專屬版本</b>，完成 WebKit/Gtk 渲染內核適配與跨平台 Node.js 環境探針。',
          '全新上線 <b>AI Agent Super 模式</b>，實現從論文構思、多模態圖表解析到 LaTeX 源碼生成的一體化深度工作流。',
          '重構資產圖譜體系，升級為聚光燈交互拓撲，支持毫秒級無感知切換與關係漫遊。',
          'UI 視覺美學大幅升級，首頁儀表盤全面採用 <i>Modern Glassmorphism</i> 設計，徹底解決深淺色模式適配問題。',
          '優化 LaTeX 編譯管線，隱藏 Windows 後台子進程黑框，並提供獨立全屏閱讀視窗。'
        ]
      },
      'en-US': {
        title: 'v1.0.2 Cross-Platform Core Release',
        highlights: [
          '<b>Multi-Platform Architecture Adaptation:</b> Native support for Windows, macOS, and Linux desktop environments, building a lightweight local sandbox.',
          '<b>Super Agent Automated LaTeX Studio:</b> Equipped with an autonomous academic writing agent, orchestrating everything from multi-source RAG retrieval to LaTeX paper compilation.',
          '<b>Dynamic & Pluggable Research Skills:</b> Pull and hot-swap specialized academic Agent skills directly via GitHub to effortlessly scale workflows.',
          '<b>Stream Spotlight Topology & Redesigned UX:</b> Introduces spotlight network topologies and adaptive viewports for an intuitive asset management experience.'
        ],
        fullNotes: [
          '<b>Cross-Platform Expansion:</b> Officially delivers <b>macOS and Linux dedicated builds</b> with WebKit/Gtk engine adaptations.',
          'Brand new <b>AI Agent Super Mode</b> launched, streamlining paper ideation, multimodal figure parsing, and LaTeX generation.',
          'Refactored knowledge graph architecture to a spotlight interactive topology for instantaneous relationship navigation.',
          'Upgraded visual aesthetics: dashboard now fully adopts <i>Modern Glassmorphism</i>.',
          'Optimized LaTeX background compiler pipeline, removing background process consoles on Windows.'
        ]
      }
    }
  },
  {
    version: 'v1.0.1',
    date: '2026-08-01',
    downloads: {
      windows: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/NexusOS/NexusOS_Setup_v1.0.1.exe'
    },
    isLatest: false,
    available: true,
    i18n: {
      'zh-CN': {
        title: 'v1.0.1 编译增强与 Agent 助手',
        highlights: [
          '<b>系统级 Agent 助手：</b>初步引入 Agent 学术写作管家。',
          '<b>工坊编译增强：</b>论文工坊底层编译器深度集成。'
        ],
        fullNotes: [
          '引入第一代 <b>Agent 学术管家</b> 框架，初步支持基础对话指令拦截。',
          '论文工坊的 LaTeX 编译器能力增强，新增支持用户自定义上传 .zip 期刊排版模板。',
          '大幅改善了针对长篇综述文献进行“全局搜索”时的响应速度和内存占用。'
        ]
      },
      'zh-TW': {
        title: 'v1.0.1 編譯增強與 Agent 助手',
        highlights: [
          '<b>系統級 Agent 助手：</b>初步引入 Agent 學術寫作管家。',
          '<b>工坊編譯增強：</b>論文工坊底層編譯器深度集成。'
        ],
        fullNotes: [
          '引入第一代 <b>Agent 學術管家</b> 框架，初步支持基礎對話指令攔截。',
          '論文工坊的 LaTeX 編譯器能力增強，新增支持用戶自定義上傳 .zip 期刊排版模板。',
          '大幅改善了針對長篇綜述文獻進行“全局搜索”時的響應速度和內存佔用。'
        ]
      },
      'en-US': {
        title: 'v1.0.1 Compiler Enhancements & Agent Assistant',
        highlights: [
          '<b>System-level Agent Assistant:</b> Introduced the first-generation Agent Academic Assistant.',
          '<b>Studio Compiler Enhancement:</b> Deeply integrated underlying LaTeX compilers.'
        ],
        fullNotes: [
          'Introduced the 1st gen <b>Agent Butler</b> framework for basic conversational prompt handling.',
          'Enhanced LaTeX compiler capabilities with custom .zip journal template uploads.',
          'Significantly reduced memory footprint and response time when searching across large survey literature.'
        ]
      }
    }
  },
  {
    version: 'v1.0.0',
    date: '2026-07-15',
    downloads: {},
    isLatest: false,
    available: false,
    i18n: {
      'zh-CN': {
        title: 'v1.0.0 正式版发布',
        highlights: [
          'NexusOS 正式版发布，底层架构全面本地化。',
          'PDF 阅读器、笔记管理及时间流引擎上线。'
        ],
        fullNotes: [
          '<b>NexusOS 1.0.0 正式版</b> 闪亮登场，为您带来纯净无网依赖的本地科研工作区！',
          '底层数据库与大模型架构全面本地隔离，保障您的核心实验数据与绝密论文隐私安全。',
          '内置自主研发的沉浸式 PDF 阅读器，支持深度划线聚合、双语即时翻译与结构化卡片笔记。',
          '创新的“时间流管理”引擎上线，一站式接管您的科研实验进度、截稿倒计时与日常安排。'
        ]
      },
      'zh-TW': {
        title: 'v1.0.0 正式版發布',
        highlights: [
          'NexusOS 正式版發布，底層架構全面本地化。',
          'PDF 閱讀器、筆記管理及時間流引擎上線。'
        ],
        fullNotes: [
          '<b>NexusOS 1.0.0 正式版</b> 閃亮登場，為您帶來純淨無網依賴的本地科研工作區！',
          '底層資料庫與大模型架構全面本地隔離，保障您的核心實驗數據與絕密論文隱私安全。',
          '內置自主研發的沉浸式 PDF 閱讀器，支持深度劃線聚合、雙語即時翻譯與結構化卡片筆記。',
          '創新的“時間流管理”引擎上線，一站式接管您的科研實驗進度、截稿倒計時與日常安排。'
        ]
      },
      'en-US': {
        title: 'v1.0.0 Official Launch',
        highlights: [
          'NexusOS Official Launch with 100% localized architecture.',
          'Immersive PDF reader, note-taking suite, and timeline engine released.'
        ],
        fullNotes: [
          '<b>NexusOS 1.0.0 Launch</b> provides a distraction-free, fully localized academic research hub!',
          'Databases and AI models are physically isolated to safeguard your research data.',
          'Built-in PDF reader with bilingual instant translation and smart markdown cards.',
          'Innovative Timeline Engine to orchestrate experimental milestones and submission countdowns.'
        ]
      }
    }
  }
]