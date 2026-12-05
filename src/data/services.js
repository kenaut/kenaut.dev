export const servicesContent = {
  zh_CN: {
    hero: {
      eyebrow: 'Freelance',
      title: '外包服务',
      tagline:
        '一个人，从需求梳理到上线维护，把想法做成能用的东西。沟通、开发与交付都由我完成，不转包。',
      ctaPrimary: '发邮件聊需求',
      ctaSecondary: '看看做过什么',
    },
    sections: {
      services: {
        title: '能做什么',
        sub: '从一个页面到完整应用，按实际需要拆分，不为了显得复杂而堆功能。',
      },
      pricing: {
        title: '参考价格',
        sub: '按范围和复杂度给出参考价，具体报价在沟通后确认。',
      },
      process: {
        title: '合作流程',
        sub: '先把范围说清楚，再开始写代码。',
      },
      principles: {
        title: '几个原则',
        sub: '技术选择可以讨论，下面这些不打算妥协。',
      },
      contact: {
        title: '开始聊',
        sub: '带着目标和大致预算来就行；还没想清楚也可以先聊。',
      },
    },
    services: [
      {
        index: '01',
        title: '网站开发',
        desc: '响应式网站、产品落地页、个人主页与内容站。关注加载速度、可读性和后续维护，不堆无用的交互。',
        tags: ['落地页', '内容站', '响应式'],
      },
      {
        index: '02',
        title: '软件开发',
        desc: '桌面工具、内部效率工具与小型 Web 应用。先明确核心流程，再设计界面，避免为了显得复杂而复杂。',
        tags: ['桌面应用', '内部工具', '小型应用'],
      },
      {
        index: '03',
        title: 'AI 功能集成',
        desc: '在现有产品或新项目中接入对话、检索、Agent 工具调用等能力。模型服务可以是你自己的 OpenAI-compatible API。',
        tags: ['对话界面', 'Agent', '现有产品'],
      },
      {
        index: '04',
        title: '开发环境配置',
        desc: '整理开发环境、构建工具链与本地配置，解决依赖冲突、版本混乱和「只有一台机器能跑」的问题。',
        tags: ['新机器初始化', '工具链', '环境统一'],
      },
      {
        index: '05',
        title: '部署协助',
        desc: '静态托管、服务器部署、域名与 HTTPS 配置。上线前检查构建产物，并留下运行与维护说明。',
        tags: ['静态站点', '服务器', '域名 HTTPS'],
      },
      {
        index: '06',
        title: '技术支持与维护',
        desc: '已有项目的故障排查、小功能迭代与日常维护。维护范围按次或按阶段约定，不强制打包成年费。',
        tags: ['问题排查', '小步迭代', '长期维护'],
      },
    ],
    processSteps: [
      {
        title: '需求与边界',
        desc: '说明目标、使用场景和不做什么。必要时先补一轮问题清单，把模糊的地方问清楚。',
      },
      {
        title: '方案与报价',
        desc: '把需求拆成可交付的模块，确认技术方案、时间和价格区间，再决定是否开始。',
      },
      {
        title: '开发与联调',
        desc: '分阶段推进，保持持续可预览。关键节点一起确认，不把问题留到最后。',
      },
      {
        title: '交付与维护',
        desc: '交付源码、运行说明与部署协助。维护范围按需另行约定，不强制打包。',
      },
    ],
    principles: [
      {
        title: '范围先说清楚',
        desc: '开始前确认包含什么、不包含什么，避免做到一半才发现理解不一致。',
      },
      {
        title: 'AI 辅助，人工验收',
        desc: '用 AI 加速探索和重复实现，关键逻辑、边界条件和最终交付仍然逐项检查。',
      },
      {
        title: '交付能被接手',
        desc: '结构清晰、依赖克制，并留下必要的运行与维护说明，方便你或其他人继续改。',
      },
      {
        title: '直接沟通',
        desc: '需求、变更和风险直接说清楚，不经过层层转述，也不在最后才抛出新问题。',
      },
    ],
    pricing: {
      recommended: '推荐',
      scopeLabel: '适合',
      note: '以上为参考价格，最终报价按实际范围、页面数量与功能复杂度确认，沟通后再定。',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: '',
          price: '¥10',
          suffix: '起',
          tagline: '一个轻量入口，先把想法放到网上。',
          features: [
            '单页静态页面或简单工具界面',
            '基础响应式适配',
            '一次内容或样式修订',
            '部署到静态托管',
            '源码与运行说明',
          ],
          scope: '个人介绍页、活动页、简单文档页',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: '',
          price: '¥20',
          suffix: '起',
          tagline: '一个完整的单页落地体验。',
          features: [
            '完整单页落地页',
            '定制视觉与轻量动效',
            '移动端适配与基础 SEO',
            '两轮修订',
            '部署协助',
          ],
          scope: '产品落地页、服务介绍页、作品集',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: '',
          price: '¥50',
          suffix: '起',
          tagline: '多页面站点或一个小型 Web 应用。',
          features: [
            '多页面网站或小型 Web 应用',
            '组件化设计与开发',
            '表单、内容或基础 API 对接',
            '性能与可访问性检查',
            '三轮修订与部署协助',
          ],
          scope: '个人主页、工具站、内容型站点',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: '按需报价',
          suffix: '',
          tagline: '按需求定制的完整产品。',
          features: [
            '按需求定制的完整应用',
            'AI 功能集成与后端接口',
            '复杂交互与数据流程',
            '部署、文档与维护建议',
            '按里程碑拆分报价',
          ],
          scope: 'AI 产品、内部工具、长期维护项目',
        },
      ],
    },
  },
  zh_TW: {
    hero: {
      eyebrow: 'Freelance',
      title: '外包服務',
      tagline:
        '一個人，從需求梳理到上線維護，把想法做成能用的東西。溝通、開發與交付都由我完成，不轉包。',
      ctaPrimary: '寄信聊需求',
      ctaSecondary: '看看做過什麼',
    },
    sections: {
      services: {
        title: '能做什麼',
        sub: '從一個頁面到完整應用，按實際需要拆分，不為了顯得複雜而堆功能。',
      },
      pricing: {
        title: '參考價格',
        sub: '按範圍和複雜度給出參考價，具體報價在溝通後確認。',
      },
      process: {
        title: '合作流程',
        sub: '先把範圍說清楚，再開始寫程式碼。',
      },
      principles: {
        title: '幾個原則',
        sub: '技術選擇可以討論，下面這些不打算妥協。',
      },
      contact: {
        title: '開始聊',
        sub: '帶著目標和大致預算來就行；還沒想清楚也可以先聊。',
      },
    },
    services: [
      {
        index: '01',
        title: '網站開發',
        desc: '響應式網站、產品落地頁、個人主頁與內容站。關注載入速度、可讀性和後續維護，不堆無用的互動。',
        tags: ['落地頁', '內容站', '響應式'],
      },
      {
        index: '02',
        title: '軟體開發',
        desc: '桌面工具、內部效率工具與小型 Web 應用。先明確核心流程，再設計介面，避免為了顯得複雜而複雜。',
        tags: ['桌面應用', '內部工具', '小型應用'],
      },
      {
        index: '03',
        title: 'AI 功能整合',
        desc: '在現有產品或新專案中接入對話、檢索、Agent 工具呼叫等能力。模型服務可以是你自己的 OpenAI-compatible API。',
        tags: ['對話介面', 'Agent', '現有產品'],
      },
      {
        index: '04',
        title: '開發環境設定',
        desc: '整理開發環境、建置工具鏈與本機設定，解決依賴衝突、版本混亂和「只有一台機器能跑」的問題。',
        tags: ['新機器初始化', '工具鏈', '環境統一'],
      },
      {
        index: '05',
        title: '部署協助',
        desc: '靜態託管、伺服器部署、網域與 HTTPS 設定。上線前檢查建置產物，並留下運行與維護說明。',
        tags: ['靜態站點', '伺服器', '網域 HTTPS'],
      },
      {
        index: '06',
        title: '技術支援與維護',
        desc: '既有專案的故障排查、小功能迭代與日常維護。維護範圍按次或按階段約定，不強制打包成年費。',
        tags: ['問題排查', '小步迭代', '長期維護'],
      },
    ],
    processSteps: [
      {
        title: '需求與邊界',
        desc: '說明目標、使用場景和不做什麼。必要時先補一輪問題清單，把模糊的地方問清楚。',
      },
      {
        title: '方案與報價',
        desc: '把需求拆成可交付的模組，確認技術方案、時間和價格區間，再決定是否開始。',
      },
      {
        title: '開發與聯調',
        desc: '分階段推進，保持持續可預覽。關鍵節點一起確認，不把問題留到最後。',
      },
      {
        title: '交付與維護',
        desc: '交付原始碼、運行說明與部署協助。維護範圍按需另行約定，不強制打包。',
      },
    ],
    principles: [
      {
        title: '範圍先說清楚',
        desc: '開始前確認包含什麼、不包含什麼，避免做到一半才發現理解不一致。',
      },
      {
        title: 'AI 輔助，人工驗收',
        desc: '用 AI 加速探索和重複實作，關鍵邏輯、邊界條件和最終交付仍然逐項檢查。',
      },
      {
        title: '交付能被接手',
        desc: '結構清晰、依賴克制，並留下必要的運行與維護說明，方便你或其他人繼續改。',
      },
      {
        title: '直接溝通',
        desc: '需求、變更和風險直接說清楚，不經過層層轉述，也不在最後才拋出新問題。',
      },
    ],
    pricing: {
      recommended: '推薦',
      scopeLabel: '適合',
      note: '以上為參考價格，最終報價按實際範圍、頁面數量與功能複雜度確認，溝通後再定。',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: '',
          price: '¥10',
          suffix: '起',
          tagline: '一個輕量入口，先把想法放到網路上。',
          features: [
            '單頁靜態頁面或簡單工具介面',
            '基礎響應式適配',
            '一次內容或樣式修訂',
            '部署到靜態託管',
            '原始碼與運行說明',
          ],
          scope: '個人介紹頁、活動頁、簡單文件頁',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: '',
          price: '¥20',
          suffix: '起',
          tagline: '一個完整的單頁落地體驗。',
          features: [
            '完整單頁落地頁',
            '客製視覺與輕量動效',
            '行動裝置適配與基礎 SEO',
            '兩輪修訂',
            '部署協助',
          ],
          scope: '產品落地頁、服務介紹頁、作品集',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: '',
          price: '¥50',
          suffix: '起',
          tagline: '多頁面站點或一個小型 Web 應用。',
          features: [
            '多頁面網站或小型 Web 應用',
            '元件化設計與開發',
            '表單、內容或基礎 API 對接',
            '效能與無障礙檢查',
            '三輪修訂與部署協助',
          ],
          scope: '個人主頁、工具站、內容型站點',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: '按需報價',
          suffix: '',
          tagline: '按需求客製的完整產品。',
          features: [
            '按需求客製的完整應用',
            'AI 功能整合與後端介面',
            '複雜互動與資料流程',
            '部署、文件與維護建議',
            '按里程碑拆分報價',
          ],
          scope: 'AI 產品、內部工具、長期維護專案',
        },
      ],
    },
  },
  en: {
    hero: {
      eyebrow: 'Freelance',
      title: 'Freelance services',
      tagline:
        'One person, from shaping the brief to shipping and maintenance. I handle communication, development and delivery myself — no subcontracting.',
      ctaPrimary: 'Email me about your project',
      ctaSecondary: "See what I've built",
    },
    sections: {
      services: {
        title: 'What I do',
        sub: 'From a single page to a complete app, split by actual need — no features added just to look complex.',
      },
      pricing: {
        title: 'Reference pricing',
        sub: 'Reference prices by scope and complexity; the final quote is confirmed after we talk.',
      },
      process: {
        title: 'How it works',
        sub: 'Agree on the scope first, then start writing code.',
      },
      principles: {
        title: 'Principles',
        sub: 'Tech choices are open to discussion; these are not.',
      },
      contact: {
        title: "Let's talk",
        sub: 'Come with a goal and a rough budget. If it is still vague, we can talk it through.',
      },
    },
    services: [
      {
        index: '01',
        title: 'Website development',
        desc: 'Responsive sites, product landing pages, personal sites and content sites. Focused on load speed, readability and maintainability — no pointless interactions.',
        tags: ['Landing page', 'Content site', 'Responsive'],
      },
      {
        index: '02',
        title: 'Software development',
        desc: 'Desktop tools, internal productivity tools and small web apps. Clarify the core flow first, then design the interface — no complexity for its own sake.',
        tags: ['Desktop app', 'Internal tool', 'Small app'],
      },
      {
        index: '03',
        title: 'AI integration',
        desc: 'Add chat, retrieval and agent tool-calling to an existing product or a new project. The model service can be your own OpenAI-compatible API.',
        tags: ['Chat UI', 'Agent', 'Existing product'],
      },
      {
        index: '04',
        title: 'Dev environment setup',
        desc: 'Clean up development environments, build tooling and local config. Fix dependency conflicts, version chaos and "it only runs on one machine".',
        tags: ['New machine', 'Toolchain', 'Consistency'],
      },
      {
        index: '05',
        title: 'Deployment help',
        desc: 'Static hosting, server deployment, domain and HTTPS setup. Check the build before launch and leave run and maintenance notes.',
        tags: ['Static site', 'Server', 'Domain HTTPS'],
      },
      {
        index: '06',
        title: 'Support & maintenance',
        desc: 'Troubleshooting, small feature iterations and daily maintenance for existing projects. Scoped per task or per phase — no forced annual package.',
        tags: ['Troubleshooting', 'Small iterations', 'Long-term support'],
      },
    ],
    processSteps: [
      {
        title: 'Scope & boundaries',
        desc: 'Clarify the goal, the use cases and what is out of scope. If needed, start with a round of questions to remove ambiguity.',
      },
      {
        title: 'Plan & quote',
        desc: 'Break the work into deliverable modules, confirm the technical approach, timeline and price range, then decide whether to start.',
      },
      {
        title: 'Build & review',
        desc: 'Work in stages with something previewable at all times. Confirm key milestones together instead of leaving issues to the end.',
      },
      {
        title: 'Delivery & upkeep',
        desc: 'Hand over source code, run notes and deployment help. Maintenance is agreed separately as needed — no forced package.',
      },
    ],
    principles: [
      {
        title: 'Scope first',
        desc: 'Confirm what is included and excluded before starting, so nobody discovers a mismatch halfway through.',
      },
      {
        title: 'AI-assisted, human-reviewed',
        desc: 'Use AI to speed up exploration and repetitive work, but check key logic, edge cases and the final delivery item by item.',
      },
      {
        title: 'Deliver something take-over-able',
        desc: 'Clear structure, restrained dependencies and the run and maintenance notes needed for you or someone else to continue.',
      },
      {
        title: 'Talk directly',
        desc: 'Say requirements, changes and risks plainly — no layers of relay, and no new problems saved for the very end.',
      },
    ],
    pricing: {
      recommended: 'Recommended',
      scopeLabel: 'Best for',
      note: 'Prices above are for reference. The final quote depends on the actual scope, page count and feature complexity.',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: 'from',
          price: '¥10',
          suffix: '',
          tagline: 'A lightweight entry point to get an idea online.',
          features: [
            'Single static page or simple tool interface',
            'Essential responsive layout',
            'One round of content or style revisions',
            'Deployment to static hosting',
            'Source code and run notes',
          ],
          scope: 'Personal intro, event page, simple docs page',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: 'from',
          price: '¥20',
          suffix: '',
          tagline: 'A complete single-page landing experience.',
          features: [
            'Complete single-page landing site',
            'Custom visual treatment and light motion',
            'Mobile layout and basic SEO',
            'Two revision rounds',
            'Deployment assistance',
          ],
          scope: 'Product landing page, services page, portfolio',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: 'from',
          price: '¥50',
          suffix: '',
          tagline: 'A multi-page site or a small web application.',
          features: [
            'Multi-page site or small web app',
            'Component-based design and development',
            'Forms, content or basic API integration',
            'Performance and accessibility pass',
            'Three revision rounds and deployment help',
          ],
          scope: 'Personal site, tool site, content-driven site',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: 'Custom quote',
          suffix: '',
          tagline: 'A complete product shaped around the brief.',
          features: [
            'Fully custom application',
            'AI integration and backend APIs',
            'Complex interactions and data flows',
            'Deployment, documentation and maintenance guidance',
            'Milestone-based quote',
          ],
          scope: 'AI product, internal tool, long-term project',
        },
      ],
    },
  },
  ja: {
    hero: {
      eyebrow: 'Freelance',
      title: '受託開発',
      tagline:
        '一人で、要件整理から公開後の保守まで。ヒアリング、開発、納品はすべて自分で行い、外注しません。',
      ctaPrimary: 'メールで相談する',
      ctaSecondary: 'これまでの制作物を見る',
    },
    sections: {
      services: {
        title: 'できること',
        sub: '1 ページからアプリ全体まで、実際の必要に応じて分解します。複雑に見せるための機能は足しません。',
      },
      pricing: {
        title: '参考価格',
        sub: '範囲と複雑さに応じた参考価格です。正式な見積もりは相談後に確定します。',
      },
      process: {
        title: '進め方',
        sub: 'まず範囲を決めてからコードを書き始めます。',
      },
      principles: {
        title: '方針',
        sub: '技術選定は相談できますが、ここは譲りません。',
      },
      contact: {
        title: 'まず相談',
        sub: '目標とおおよその予算を持ってきてください。まだ固まっていなくても大丈夫です。',
      },
    },
    services: [
      {
        index: '01',
        title: 'ウェブサイト開発',
        desc: 'レスポンシブサイト、製品ランディングページ、個人サイト、コンテンツサイト。表示速度、読みやすさ、保守性を重視し、不要な演出は入れません。',
        tags: ['ランディング', 'コンテンツサイト', 'レスポンシブ'],
      },
      {
        index: '02',
        title: 'ソフトウェア開発',
        desc: 'デスクトップツール、社内効率化ツール、小さな Web アプリ。まず中心の流れを決め、それから画面を設計します。複雑に見せるための複雑さは避けます。',
        tags: ['デスクトップアプリ', '社内ツール', '小規模アプリ'],
      },
      {
        index: '03',
        title: 'AI 機能の組み込み',
        desc: '既存製品や新規プロジェクトに、対話、検索、Agent のツール呼び出しなどを組み込みます。モデルはご自身の OpenAI 互換 API も利用できます。',
        tags: ['チャット UI', 'Agent', '既存製品'],
      },
      {
        index: '04',
        title: '開発環境の構築',
        desc: '開発環境、ビルドツールチェーン、ローカル設定を整理します。依存関係の衝突、バージョンの混乱、「1 台のマシンでしか動かない」問題を解消します。',
        tags: ['初期セットアップ', 'ツールチェーン', '環境統一'],
      },
      {
        index: '05',
        title: 'デプロイ支援',
        desc: '静的ホスティング、サーバー配備、ドメインと HTTPS の設定。公開前にビルド成果物を確認し、運用と保守の手順を残します。',
        tags: ['静的サイト', 'サーバー', 'ドメイン HTTPS'],
      },
      {
        index: '06',
        title: '技術サポートと保守',
        desc: '既存プロジェクトの障害調査、小規模な機能追加、日常的な保守。範囲は都度またはフェーズ単位で決め、年間契約の押し付けはしません。',
        tags: ['調査', '小さな改善', '長期保守'],
      },
    ],
    processSteps: [
      {
        title: '要件と境界',
        desc: '目的、利用場面、やらないことを明確にします。必要なら先に質問リストを作り、曖昧な点を確認します。',
      },
      {
        title: '方針と見積もり',
        desc: '要件を納品単位のモジュールに分け、技術方針、期間、価格帯を確認してから開始を決めます。',
      },
      {
        title: '開発と確認',
        desc: '段階的に進め、常にプレビューできる状態を保ちます。要所は一緒に確認し、問題を最後まで持ち越しません。',
      },
      {
        title: '納品と保守',
        desc: 'ソースコード、実行手順、デプロイ支援を納品します。保守は必要に応じて別途決め、押し付けません。',
      },
    ],
    principles: [
      {
        title: '範囲を先に明確に',
        desc: '開始前に含むもの・含まないものを確認し、途中で認識のずれに気づく事態を避けます。',
      },
      {
        title: 'AI 活用、人の確認',
        desc: 'AI で探索と反復作業を速めますが、重要なロジック、境界条件、最終納品は項目ごとに確認します。',
      },
      {
        title: '引き継げる納品',
        desc: '構造を明確にし、依存を抑え、あなたや他の人が続けられるよう実行と保守の手順を残します。',
      },
      {
        title: '直接話す',
        desc: '要件、変更、リスクは率直に伝えます。何段もの伝言を挟まず、最後になって新しい問題を出しません。',
      },
    ],
    pricing: {
      recommended: 'おすすめ',
      scopeLabel: '向いている用途',
      note: '表示価格は参考です。最終的な見積もりは、実際の範囲、ページ数、機能の複雑さを確認したうえで決めます。',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: '',
          price: '¥10',
          suffix: '〜',
          tagline: 'まずはアイデアをウェブに置く軽量な入口。',
          features: [
            '1 ページの静的サイトまたは簡単なツール画面',
            '基本的なレスポンシブ対応',
            'コンテンツまたはスタイルの修正 1 回',
            '静的ホスティングへのデプロイ',
            'ソースコードと実行手順',
          ],
          scope: '自己紹介ページ、イベントページ、簡単なドキュメント',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: '',
          price: '¥20',
          suffix: '〜',
          tagline: '1 ページのランディング体験をひと通り。',
          features: [
            '1 ページのランディングサイト',
            'カスタムな見た目と軽いモーション',
            'モバイル対応と基本的な SEO',
            '2 回の修正',
            'デプロイ支援',
          ],
          scope: '製品ランディングページ、サービス紹介、ポートフォリオ',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: '',
          price: '¥50',
          suffix: '〜',
          tagline: '複数ページのサイト、または小さな Web アプリ。',
          features: [
            '複数ページのサイトまたは小さな Web アプリ',
            'コンポーネント設計と開発',
            'フォーム、コンテンツ、基本的な API 連携',
            'パフォーマンスとアクセシビリティの確認',
            '3 回の修正とデプロイ支援',
          ],
          scope: '個人サイト、ツールサイト、コンテンツ中心のサイト',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: '応相談',
          suffix: '',
          tagline: '要件に合わせて形にするフルカスタム製品。',
          features: [
            '要件に合わせたフルカスタムアプリ',
            'AI 機能の組み込みとバックエンド API',
            '複雑なインタラクションとデータフロー',
            'デプロイ、ドキュメント、保守の提案',
            'マイルストーン単位の見積もり',
          ],
          scope: 'AI 製品、社内ツール、長期保守プロジェクト',
        },
      ],
    },
  },
  es: {
    hero: {
      eyebrow: 'Freelance',
      title: 'Servicios freelance',
      tagline:
        'Una persona, desde ordenar el brief hasta el despliegue y el mantenimiento. La comunicación, el desarrollo y la entrega los hago yo, sin subcontratar.',
      ctaPrimary: 'Escríbeme sobre tu proyecto',
      ctaSecondary: 'Ver lo que he hecho',
    },
    sections: {
      services: {
        title: 'Qué hago',
        sub: 'De una página a una aplicación completa, dividido según la necesidad real, sin funciones de relleno.',
      },
      pricing: {
        title: 'Precios de referencia',
        sub: 'Precios orientativos según alcance y complejidad; el presupuesto final se confirma tras hablar.',
      },
      process: {
        title: 'Cómo trabajamos',
        sub: 'Primero el alcance, luego el código.',
      },
      principles: {
        title: 'Principios',
        sub: 'Las decisiones técnicas se pueden discutir; estos puntos no.',
      },
      contact: {
        title: 'Hablemos',
        sub: 'Ven con un objetivo y un presupuesto aproximado. Si aún no está claro, lo vemos juntos.',
      },
    },
    services: [
      {
        index: '01',
        title: 'Desarrollo web',
        desc: 'Sitios responsive, landings de producto, sitios personales y de contenido. Me centro en la velocidad de carga, la legibilidad y el mantenimiento, sin interacciones inútiles.',
        tags: ['Landing', 'Sitio de contenido', 'Responsive'],
      },
      {
        index: '02',
        title: 'Desarrollo de software',
        desc: 'Herramientas de escritorio, utilidades internas y pequeñas aplicaciones web. Primero el flujo principal, luego la interfaz; sin complejidad solo para parecer complejo.',
        tags: ['App de escritorio', 'Herramienta interna', 'App pequeña'],
      },
      {
        index: '03',
        title: 'Integración de IA',
        desc: 'Añado conversación, búsqueda y uso de herramientas por agentes a un producto existente o a uno nuevo. El modelo puede ser tu propia API compatible con OpenAI.',
        tags: ['Interfaz de chat', 'Agent', 'Producto existente'],
      },
      {
        index: '04',
        title: 'Configuración del entorno',
        desc: 'Ordeno el entorno de desarrollo, las herramientas de build y la configuración local. Resuelvo conflictos de dependencias, versiones caóticas y el "solo funciona en una máquina".',
        tags: ['Máquina nueva', 'Toolchain', 'Consistencia'],
      },
      {
        index: '05',
        title: 'Ayuda con el despliegue',
        desc: 'Hosting estático, despliegue en servidor, dominio y HTTPS. Reviso el build antes de publicar y dejo notas de ejecución y mantenimiento.',
        tags: ['Sitio estático', 'Servidor', 'Dominio HTTPS'],
      },
      {
        index: '06',
        title: 'Soporte y mantenimiento',
        desc: 'Diagnóstico de fallos, pequeñas mejoras y mantenimiento diario de proyectos existentes. El alcance se acuerda por tarea o por fase, sin paquetes anuales forzados.',
        tags: ['Diagnóstico', 'Mejoras pequeñas', 'Largo plazo'],
      },
    ],
    processSteps: [
      {
        title: 'Alcance y límites',
        desc: 'Aclaramos el objetivo, los casos de uso y lo que queda fuera. Si hace falta, empezamos con una ronda de preguntas para eliminar ambigüedades.',
      },
      {
        title: 'Plan y presupuesto',
        desc: 'Divido el trabajo en módulos entregables y confirmamos el enfoque técnico, el plazo y el rango de precio antes de decidir si empezamos.',
      },
      {
        title: 'Desarrollo y revisión',
        desc: 'Avanzamos por etapas con algo que se pueda previsualizar siempre. Confirmamos los hitos juntos y no dejamos problemas para el final.',
      },
      {
        title: 'Entrega y mantenimiento',
        desc: 'Entrego el código, las notas de ejecución y ayuda con el despliegue. El mantenimiento se acuerda aparte según necesidad, sin paquetes forzados.',
      },
    ],
    principles: [
      {
        title: 'Primero el alcance',
        desc: 'Confirmar qué entra y qué no antes de empezar evita descubrir a mitad de camino que no coincidimos.',
      },
      {
        title: 'IA asistida, revisión humana',
        desc: 'Uso IA para acelerar la exploración y el trabajo repetitivo, pero reviso la lógica clave, los casos límite y la entrega final punto por punto.',
      },
      {
        title: 'Entregar algo que se pueda continuar',
        desc: 'Estructura clara, dependencias contenidas y las notas necesarias para que tú u otra persona sigáis trabajando.',
      },
      {
        title: 'Hablar claro',
        desc: 'Requisitos, cambios y riesgos se dicen directamente, sin cadenas de mensajes y sin guardar problemas nuevos para el final.',
      },
    ],
    pricing: {
      recommended: 'Recomendado',
      scopeLabel: 'Ideal para',
      note: 'Los precios son de referencia. El presupuesto final depende del alcance real, el número de páginas y la complejidad de las funciones.',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: 'desde',
          price: '¥10',
          suffix: '',
          tagline: 'Una entrada ligera para poner una idea en línea.',
          features: [
            'Una página estática o una interfaz de herramienta sencilla',
            'Adaptación responsive básica',
            'Una ronda de cambios de contenido o estilo',
            'Despliegue en hosting estático',
            'Código fuente y notas de ejecución',
          ],
          scope: 'Presentación personal, página de evento, documentación sencilla',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: 'desde',
          price: '¥20',
          suffix: '',
          tagline: 'Una experiencia de landing de una sola página, completa.',
          features: [
            'Landing de una sola página completa',
            'Tratamiento visual a medida y movimiento ligero',
            'Adaptación móvil y SEO básico',
            'Dos rondas de cambios',
            'Ayuda con el despliegue',
          ],
          scope: 'Landing de producto, página de servicios, portafolio',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: 'desde',
          price: '¥50',
          suffix: '',
          tagline: 'Un sitio de varias páginas o una pequeña aplicación web.',
          features: [
            'Sitio multipágina o pequeña aplicación web',
            'Diseño y desarrollo por componentes',
            'Formularios, contenido o integración básica de API',
            'Revisión de rendimiento y accesibilidad',
            'Tres rondas de cambios y ayuda con el despliegue',
          ],
          scope: 'Sitio personal, sitio de herramientas, sitio de contenido',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: 'Presupuesto a medida',
          suffix: '',
          tagline: 'Un producto completo a medida según el encargo.',
          features: [
            'Aplicación completamente a medida',
            'Integración de IA y APIs de backend',
            'Interacciones y flujos de datos complejos',
            'Despliegue, documentación y guía de mantenimiento',
            'Presupuesto por hitos',
          ],
          scope: 'Producto de IA, herramienta interna, proyecto de largo plazo',
        },
      ],
    },
  },
  uk: {
    hero: {
      eyebrow: 'Freelance',
      title: 'Послуги на замовлення',
      tagline:
        'Одна людина — від уточнення завдання до запуску й підтримки. Комунікацію, розробку та здачу роблю сам, без субпідряду.',
      ctaPrimary: 'Написати про проєкт',
      ctaSecondary: 'Подивитися, що я робив',
    },
    sections: {
      services: {
        title: 'Що я роблю',
        sub: 'Від однієї сторінки до повного застосунку — поділ за реальною потребою, без функцій для вигляду.',
      },
      pricing: {
        title: 'Орієнтовні ціни',
        sub: 'Ціни залежно від обсягу й складності; остаточну вартість узгоджуємо після розмови.',
      },
      process: {
        title: 'Як це працює',
        sub: 'Спершу узгоджуємо обсяг, потім пишемо код.',
      },
      principles: {
        title: 'Принципи',
        sub: 'Технічні рішення можна обговорювати; ці принципи — ні.',
      },
      contact: {
        title: 'Почнімо',
        sub: 'Приходьте з метою та приблизним бюджетом. Якщо ще не визначилися — обговоримо.',
      },
    },
    services: [
      {
        index: '01',
        title: 'Розробка сайтів',
        desc: 'Адаптивні сайти, лендінги продуктів, особисті сайти та контентні сайти. Увага до швидкості завантаження, читабельності й подальшої підтримки, без зайвих взаємодій.',
        tags: ['Лендінг', 'Контентний сайт', 'Адаптивність'],
      },
      {
        index: '02',
        title: 'Розробка програмного забезпечення',
        desc: 'Настільні інструменти, внутрішні утиліти та невеликі вебзастосунки. Спершу основний процес, потім інтерфейс — без складності заради складності.',
        tags: ['Настільний застосунок', 'Внутрішній інструмент', 'Малий застосунок'],
      },
      {
        index: '03',
        title: 'Інтеграція ШІ',
        desc: 'Додаю діалоги, пошук і виклик інструментів агентами до наявного продукту чи нового проєкту. Модель може бути вашим OpenAI-сумісним API.',
        tags: ['Чат-інтерфейс', 'Agent', 'Наявний продукт'],
      },
      {
        index: '04',
        title: 'Налаштування середовища',
        desc: 'Упорядковую середовище розробки, інструменти збірки та локальні налаштування. Вирішую конфлікти залежностей, хаос версій і проблему «працює лише на одній машині».',
        tags: ['Нова машина', 'Інструменти', 'Узгодженість'],
      },
      {
        index: '05',
        title: 'Допомога з розгортанням',
        desc: 'Статичний хостинг, розгортання на сервері, домен і HTTPS. Перевіряю збірку перед запуском і залишаю інструкції з роботи та підтримки.',
        tags: ['Статичний сайт', 'Сервер', 'Домен HTTPS'],
      },
      {
        index: '06',
        title: 'Підтримка й обслуговування',
        desc: 'Діагностика збоїв, невеликі доопрацювання та щоденна підтримка наявних проєктів. Обсяг узгоджуємо за задачу або етап, без нав’язаного річного пакета.',
        tags: ['Діагностика', 'Малі ітерації', 'Довгостроково'],
      },
    ],
    processSteps: [
      {
        title: 'Обсяг і межі',
        desc: 'Уточнюємо мету, сценарії використання і те, що не входить. За потреби починаємо з переліку питань, щоб прибрати неясності.',
      },
      {
        title: 'План і кошторис',
        desc: 'Розбиваю роботу на модулі, які можна здати, і ми підтверджуємо технічний підхід, терміни та діапазон ціни, перш ніж почати.',
      },
      {
        title: 'Розробка й перевірка',
        desc: 'Рухаємося етапами, завжди маючи версію для перегляду. Ключові віхи підтверджуємо разом і не залишаємо проблем на кінець.',
      },
      {
        title: 'Здача й підтримка',
        desc: 'Передаю код, інструкції із запуску та допомогу з розгортанням. Підтримку узгоджуємо окремо за потреби, без нав’язаних пакетів.',
      },
    ],
    principles: [
      {
        title: 'Спершу обсяг',
        desc: 'Підтвердити, що входить і що не входить, до початку роботи — щоб не виявити розбіжність на півдорозі.',
      },
      {
        title: 'ШІ допомагає, людина перевіряє',
        desc: 'ШІ прискорює дослідження й повторювану роботу, але ключову логіку, крайові випадки та фінальну здачу перевіряю пункт за пунктом.',
      },
      {
        title: 'Здавати те, що можна продовжити',
        desc: 'Зрозуміла структура, стримані залежності та потрібні інструкції, щоб ви або інша людина могли працювати далі.',
      },
      {
        title: 'Говорити прямо',
        desc: 'Вимоги, зміни й ризики озвучую безпосередньо, без ланцюжків переказів і без нових проблем наприкінці.',
      },
    ],
    pricing: {
      recommended: 'Рекомендовано',
      scopeLabel: 'Для чого',
      note: 'Ціни вказано для орієнтиру. Остаточна вартість залежить від реального обсягу, кількості сторінок і складності функцій.',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: 'від',
          price: '¥10',
          suffix: '',
          tagline: 'Легкий старт, щоб викласти ідею в інтернет.',
          features: [
            'Одна статична сторінка або простий інтерфейс інструмента',
            'Базова адаптивність',
            'Один раунд правок контенту або стилів',
            'Розгортання на статичному хостингу',
            'Вихідний код та інструкції із запуску',
          ],
          scope: 'Особиста сторінка, сторінка події, проста документація',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: 'від',
          price: '¥20',
          suffix: '',
          tagline: 'Повноцінний односторінковий лендінг.',
          features: [
            'Повноцінний односторінковий лендінг',
            'Індивідуальний візуальний стиль і легка анімація',
            'Мобільна адаптація та базове SEO',
            'Два раунди правок',
            'Допомога з розгортанням',
          ],
          scope: 'Лендінг продукту, сторінка послуг, портфоліо',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: 'від',
          price: '¥50',
          suffix: '',
          tagline: 'Багатосторінковий сайт або невеликий вебзастосунок.',
          features: [
            'Багатосторінковий сайт або невеликий вебзастосунок',
            'Компонентний дизайн і розробка',
            'Форми, контент або базова інтеграція API',
            'Перевірка продуктивності та доступності',
            'Три раунди правок і допомога з розгортанням',
          ],
          scope: 'Особистий сайт, сайт інструментів, контентний сайт',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: 'За запитом',
          suffix: '',
          tagline: 'Повний продукт, створений під ваш запит.',
          features: [
            'Повністю індивідуальний застосунок',
            'Інтеграція ШІ та бекенд-API',
            'Складні взаємодії та потоки даних',
            'Розгортання, документація й поради з підтримки',
            'Кошторис за етапами',
          ],
          scope: 'ШІ-продукт, внутрішній інструмент, довгостроковий проєкт',
        },
      ],
    },
  },
  ko: {
    hero: {
      eyebrow: 'Freelance',
      title: '외주 서비스',
      tagline:
        '한 사람이 요구 정리부터 배포와 유지보수까지. 상담, 개발, 납품을 직접 하고 하청하지 않습니다.',
      ctaPrimary: '이메일로 상담하기',
      ctaSecondary: '작업물 보기',
    },
    sections: {
      services: {
        title: '할 수 있는 일',
        sub: '한 페이지부터 완성된 앱까지, 실제 필요에 따라 나눕니다. 복잡해 보이려고 기능을 더하지 않습니다.',
      },
      pricing: {
        title: '참고 가격',
        sub: '범위와 복잡도에 따른 참고 가격입니다. 최종 견적은 상담 후 확정합니다.',
      },
      process: {
        title: '진행 방식',
        sub: '먼저 범위를 정하고 코드를 작성합니다.',
      },
      principles: {
        title: '원칙',
        sub: '기술 선택은 논의할 수 있지만, 이 원칙은 양보하지 않습니다.',
      },
      contact: {
        title: '시작하기',
        sub: '목표와 대략적인 예산을 가지고 오세요. 아직 정리되지 않았어도 괜찮습니다.',
      },
    },
    services: [
      {
        index: '01',
        title: '웹사이트 개발',
        desc: '반응형 사이트, 제품 랜딩 페이지, 개인 사이트, 콘텐츠 사이트. 로딩 속도, 가독성, 유지보수에 집중하고 불필요한 상호작용은 넣지 않습니다.',
        tags: ['랜딩 페이지', '콘텐츠 사이트', '반응형'],
      },
      {
        index: '02',
        title: '소프트웨어 개발',
        desc: '데스크톱 도구, 내부 생산성 도구, 작은 웹 앱. 핵심 흐름을 먼저 정하고 화면을 설계하며, 복잡해 보이기 위한 복잡함은 피합니다.',
        tags: ['데스크톱 앱', '내부 도구', '소규모 앱'],
      },
      {
        index: '03',
        title: 'AI 기능 통합',
        desc: '기존 제품이나 새 프로젝트에 대화, 검색, Agent 도구 호출 등을 연결합니다. 모델 서비스는 직접 보유한 OpenAI 호환 API를 사용할 수 있습니다.',
        tags: ['채팅 UI', 'Agent', '기존 제품'],
      },
      {
        index: '04',
        title: '개발 환경 설정',
        desc: '개발 환경, 빌드 도구 체인, 로컬 설정을 정리합니다. 의존성 충돌, 버전 혼란, "한 대의 컴퓨터에서만 실행되는" 문제를 해결합니다.',
        tags: ['새 장비', '도구 체인', '환경 통일'],
      },
      {
        index: '05',
        title: '배포 지원',
        desc: '정적 호스팅, 서버 배포, 도메인과 HTTPS 설정. 배포 전 빌드 결과물을 확인하고 운영 및 유지보수 안내를 남깁니다.',
        tags: ['정적 사이트', '서버', '도메인 HTTPS'],
      },
      {
        index: '06',
        title: '기술 지원 및 유지보수',
        desc: '기존 프로젝트의 장애 진단, 작은 기능 개선, 일상 유지보수. 범위는 건별 또는 단계별로 정하며 연간 패키지를 강요하지 않습니다.',
        tags: ['문제 진단', '작은 개선', '장기 유지보수'],
      },
    ],
    processSteps: [
      {
        title: '요구와 경계',
        desc: '목표, 사용 상황, 하지 않을 일을 명확히 합니다. 필요하면 질문 목록을 먼저 만들어 모호한 부분을 확인합니다.',
      },
      {
        title: '방안과 견적',
        desc: '요구를 납품 가능한 모듈로 나누고 기술 방안, 일정, 가격 범위를 확인한 뒤 시작 여부를 정합니다.',
      },
      {
        title: '개발과 검토',
        desc: '단계적으로 진행하며 항상 미리 볼 수 있는 상태를 유지합니다. 핵심 지점은 함께 확인하고 문제를 마지막까지 미루지 않습니다.',
      },
      {
        title: '납품과 유지보수',
        desc: '소스 코드, 실행 안내, 배포 지원을 전달합니다. 유지보수는 필요에 따라 별도로 정하며 강요하지 않습니다.',
      },
    ],
    principles: [
      {
        title: '범위부터 명확히',
        desc: '시작 전에 포함되는 것과 아닌 것을 확인해, 중간에야 이해가 어긋났음을 발견하는 일을 피합니다.',
      },
      {
        title: 'AI 보조, 사람 검수',
        desc: 'AI로 탐색과 반복 작업을 빠르게 하되, 핵심 로직과 경계 조건, 최종 납품은 항목별로 확인합니다.',
      },
      {
        title: '이어받을 수 있는 납품',
        desc: '구조를 명확히 하고 의존성을 절제하며, 당신이나 다른 사람이 계속 수정할 수 있도록 실행과 유지보수 안내를 남깁니다.',
      },
      {
        title: '직접 소통',
        desc: '요구, 변경, 위험을 직접 말합니다. 여러 단계의 전달을 거치지 않고, 마지막에 새로운 문제를 꺼내지 않습니다.',
      },
    ],
    pricing: {
      recommended: '추천',
      scopeLabel: '적합한 용도',
      note: '표시된 가격은 참고용입니다. 최종 견적은 실제 범위, 페이지 수, 기능 복잡도를 확인한 뒤 정합니다.',
      plans: [
        {
          id: 'mini',
          name: 'Mini',
          prefix: '',
          price: '¥10',
          suffix: '부터',
          tagline: '아이디어를 먼저 웹에 올리는 가벼운 시작.',
          features: [
            '한 페이지 정적 사이트 또는 간단한 도구 화면',
            '기본 반응형 대응',
            '콘텐츠 또는 스타일 수정 1회',
            '정적 호스팅 배포',
            '소스 코드와 실행 안내',
          ],
          scope: '개인 소개 페이지, 이벤트 페이지, 간단한 문서 페이지',
        },
        {
          id: 'basic',
          name: 'Basic',
          prefix: '',
          price: '¥20',
          suffix: '부터',
          tagline: '완성도 있는 한 페이지 랜딩 경험.',
          features: [
            '완성형 한 페이지 랜딩 사이트',
            '맞춤 비주얼과 가벼운 모션',
            '모바일 대응과 기본 SEO',
            '수정 2회',
            '배포 지원',
          ],
          scope: '제품 랜딩 페이지, 서비스 소개, 포트폴리오',
        },
        {
          id: 'standard',
          name: 'Standard',
          prefix: '',
          price: '¥50',
          suffix: '부터',
          tagline: '여러 페이지 사이트 또는 작은 웹 앱.',
          features: [
            '여러 페이지 사이트 또는 작은 웹 앱',
            '컴포넌트 기반 설계와 개발',
            '폼, 콘텐츠 또는 기본 API 연동',
            '성능과 접근성 점검',
            '수정 3회와 배포 지원',
          ],
          scope: '개인 사이트, 도구 사이트, 콘텐츠 사이트',
          recommended: true,
        },
        {
          id: 'advanced',
          name: 'Advanced',
          prefix: '',
          price: '맞춤 견적',
          suffix: '',
          tagline: '요구에 맞춰 만드는 완전 맞춤 제품.',
          features: [
            '요구에 맞춘 완전 맞춤 앱',
            'AI 기능 통합과 백엔드 API',
            '복잡한 인터랙션과 데이터 흐름',
            '배포, 문서, 유지보수 안내',
            '마일스톤 기준 견적',
          ],
          scope: 'AI 제품, 내부 도구, 장기 유지보수 프로젝트',
        },
      ],
    },
  },
}
