import type { Dictionary } from "./es";

export const zh: Dictionary = {
  meta: {
    title: "Diego Galisteo Reina · 高级全栈工程师",
    description:
      "Diego Galisteo Reina，高级全栈工程师。项目、简历与联系方式。",
  },
  nav: { projects: "项目", cv: "简历", contact: "联系", language: "语言" },
  hero: {
    role: "高级全栈工程师",
    tagline: "我用 React、Angular、Node (NestJS) 或 Python 端到端构建 Web 应用。",
    seeProjects: "查看项目",
    contactMe: "联系我",
  },
  projects: {
    title: "项目",
    subtitle: "四个项目，从构想到上线。点击任意一个查看详情。",
    demo: "演示",
    repo: "GitHub",
    inProgress: "开发中",
    back: "项目",
    technologies: "技术栈",
    relatedTitle: "相关项目",
    demoAccount: {"title": "使用以下账号体验演示", "email": "邮箱", "password": "密码"},
    items: {
      "zitytraining": {"name": "Zitytraining", "description": "一套完整的健身房管理应用：日历、客户、训练、账务与支付，专为手机使用而设计。", "details": ["Zitytraining 是为一家真实健身房打造的完整管理平台，从零开发，目前已在日常运营中服务真实的客户、教练和支付。", "过程中涉及的产品难题：多名客户共享的课程该用什么数据模型、套餐在月中暂停或结束时如何公平计费，以及如何让共享日历在手机上单手也能顺畅使用。"], "gallery": [], "tagline": "", "sections": [{"title": "功能", "items": ["排课 — 支持拖放的日历，每位教练有专属颜色，提供日视图和周视图以及移动端手势（左右滑动切换日期；拖动课程到屏幕边缘即可在拖动过程中跳到下一天）。循环课程在夏令时切换时依然准确，节假日自动显示。", "客户与教练管理 — 个人资料、数字化的健康问卷、带体成分图表的进度跟踪，以及每位客户的课程记录（已上课 / 已取消 / 节假日）。", "训练工具 — 分类的动作库和训练计划编辑器（组数、次数、重量、超级组、rest-pause），可直接分配给日历中的某节课。", "员工考勤 — 教练上下班打卡，管理员可查看整个团队的每周视图。", "套餐与支付 — 管理员可配置的套餐目录（私教/双人/三人、频次、价格），并通过 Stripe Checkout 购买订阅或课时包，由 webhook 驱动套餐激活。", "账务 — 覆盖所有客户的月度表格：已开票、已收款，按天细分，并能处理月中暂停、变更或结束的套餐。", "完全响应式 — 真正用心适配移动端：安全区域、iOS 滚动特性以及接近原生的交互体验。", "自动化测试 — 后端使用 Jest 测试，前端使用 Playwright 进行端到端测试。"]}], "related": null, "demoNote": null},
      "china-history": {"name": "China History", "description": "三个大语言模型相互对话，在任何地点、任何时间重现中国历史，并基于真实史料生成叙述和写实插图。", "details": ["三个大语言模型相互对话，尽可能忠实地在任何地点、任何时间重现中国历史：在地图上随意点击，选择年份，即可实时获得叙述和写实风格的插图，内容以真实史料为依据，而不是模型泛泛的幻觉。"], "gallery": ["首页与卫星地图，以及按朝代划分的时间轴。", "历史节点的文字视图：南阳，公元 25 年，包含生成的叙述和插图。", "AI 流程架构：LangGraph 编排、RAG、Claude、OpenAI 与图片审查。"], "tagline": "能够自我改进的中国历史生成器", "sections": [{"title": "三个大语言模型", "items": ["历史学家 — 借助 RAG 流程、图像数据库和自身知识，撰写某地某时的历史，并为插画师编写提示词。", "插画师 — 负责生成图像的大语言模型，把场景画出来。", "监督者 — 审查结果并纠正前两者的错误，让下一轮迭代更接近历史真实。"]}, {"title": "技术亮点", "items": ["基于 LangGraph 的智能体流程 — 用状态图（NestJS + LangChain）编排地理解析、地标识别、针对背景/建筑/服饰的 RAG、提示词构建和图像生成，并为每个阶段做缓存。", "混合式 RAG，而不只是语义检索 — 我把一本关于中国服饰考古的学术著作索引到 MongoDB Atlas Vector Search 中，但纯向量检索总会返回错误的年代。解决办法是结合结构化过滤（年份、章节、坐标），精确度优先于相似度。", "600 多件真实考古文物 — 提取并自动分类了数百张照片和线图，每一项都标注了年代、章节和出土地点。", "多参考图的图像生成 — 系统按类别和地理远近最多挑选 16 张真实参考照片，输入图像编辑模型，并附明确的指令来避免常见错误：把毫不相干的物品混在一起、错配奢侈品、给所有人复制同一件衣服。", "真实的地理定位 — 集成 CHGIS（哈佛–复旦），按所查询年份所属朝代来解析地名和疆界，而不是用今天的地理。"]}], "related": {"text": "它所使用的历史节点和段落由 Historical Documents Reader 发布。", "cta": "查看 Historical Documents Reader"}, "demoNote": null},
      "elite-trainer": {"name": "Élite Trainer", "description": "AI 私人教练：自研智能体查询真实数据，生成经代码校验的训练计划和饮食方案，每个用户的成本都有计量和上限。", "details": ["一款用 React Native 开发、面向 iPhone、即将登陆 App Store 的应用，用于记录训练、饮食、步数和体重，并配有基于这些数据工作的 AI 教练。整个应用由我独立端到端开发，直接基于 Anthropic SDK 集成 Claude，未使用任何智能体框架。", "难点不在于把聊天界面接到大语言模型上，而在于让它基于真实数据回答、让生成的内容符合应用的数据结构，并让每一次调用都有计量和限制。"], "gallery": [], "tagline": "AI 私人教练，为你设计训练计划和饮食方案，并逐次跟踪训练进展。重点：工具调用与成本控制。", "sections": [{"title": "工具调用", "items": ["自研智能体循环 — 12 个工具，用于查询历史记录和各类资料库，并提出计划方案。每条消息最多 6 轮，最后一轮通过 tool_choice: none 强制给出回答。", "模型提议，服务器决定 — 任何操作执行前，输入都先经过 Zod 校验。所有工具都不接收用户 ID：由服务器设定，因此模型无法决定访问谁的数据。", "受控的操作影响 — 工具按顺序执行，每条消息只允许一个方案。用户接受之前，任何内容都不会成为其计划；接受操作是原子的，避免重复创建。", "设计与转换分离 — 智能体自由设计，再由第二次调用将其转换为应用的格式，只有这一步了解应用的限制。结果由代码校验。", "业务规则写在代码里 — 热量和营养素不由模型计算。低于安全下限的饮食方案不会被保存：原因会作为工具结果返回，让模型进行修正。", "结构化输出 — 每次训练的点评通过严格模式的工具返回，若不符合格式则重试一次。"]}, {"title": "成本控制", "items": ["逐次调用计量 — 记录用户、模型、停止原因和 token 用量，包括工具轮次、格式转换、训练点评以及中途失败的回答。", "按套餐配额 — 每月 token 上限，由服务器在开始前以及智能体的每一个新轮次前检查。", "单次请求限制 — 每次调用都设置 max_tokens，限制轮次数量，将历史记录裁剪到约 6,000 个 token（估算），并使用低推理强度。", "最小上下文 — 模型只接收由代码生成的简短用户档案，细节通过工具按需获取，而不是接收全部历史记录。", "可视化 — 管理面板按用户和月份显示 token 用量和预估成本。"]}, {"title": "架构", "items": ["异步聊天上的流式输出 — API 先返回一个 ID，在后台生成内容并以流式方式接收 Claude 的回答；应用轮询进度并逐步显示。这样长时间的生成不会受 API Gateway 30 秒限制的影响。", "端到端 TypeScript — Monorepo：Expo（React Native）应用、NestJS API，两端共享类型和 Zod 校验。AWS 基础设施用 CDK 管理。"]}], "related": null, "demoNote": null},
      "historical-documents-reader": {"name": "Historical Documents Reader", "description": "上传一份历史 PDF，AI 会提取其中的历史节点、人物和段落，为 China History 提供数据。", "details": ["基于 AWS 的无服务器应用，用于阅读、翻译和分析有关中国历史的书籍。它提取带有地点、年份和坐标的历史节点，并发布到为 China History 提供数据的数据库中。", "上传 PDF 后，你可以逐页阅读并将其翻译成西班牙语。需要时，AI 流程会对它进行分析：切分文本、计算向量嵌入、为每个片段标注年份范围，并提取带有地点和坐标的历史节点。检查结果后，只需点一下按钮即可发布到生产环境。China History（作品集中的另一个应用）会从那里读取这些数据，用于搜索和地图。"], "gallery": ["", "AWS 无服务器架构：上传、翻译、基于 Step Functions 的 AI 分析、审阅以及发布到生产环境。"], "tagline": "", "sections": [{"title": "功能", "items": ["带翻译的阅读器 — PDF 查看器，支持连续滚动和按需翻译成西班牙语，并按页缓存。如果 PDF 是扫描件，则通过 OCR（Amazon Textract 或 OpenAI 视觉）识别。", "AI 分析 — 为每个片段标注年份，提取历史节点并附上书中原句作为依据，生成跨书籍不重复的人物档案。", "带引用的智能体 — 以流式方式回答关于某本书或所有书籍的问题，并标明每个来源的页码。如果没有相关内容，它会说找不到，而不是编造。", "带预览的发布 — 写入生产环境之前，先展示将会发生什么：多少个片段、历史节点和人物，以及有多少历史节点因已在数据库中而被舍弃。"]}, {"title": "技术亮点", "items": ["端到端的 AWS 无服务器架构 — S3、CloudFront、带 Cognito 登录的 API Gateway、Python Lambda（以及一个用于流式输出的 Node.js Lambda）、Step Functions、DynamoDB 和 EventBridge。全部用 TypeScript 的 CDK 定义，通过 GitHub Actions 与 OIDC 持续部署，不保存任何密钥。", "Step Functions 中的分批流水线 — 一本 800 页的书的分析被拆成多批并行执行，进度条反映真实进度，失败后可以续跑。", "手工衡量的数据质量 — 我检查了第一本真实书籍的历史节点，发现 28 个中有 5 个年份错位。这促使我修改了提示词，对每条引文与原文进行校验，并且不再在未经裁判模型判断的情况下合并同名人物。", "带验证的级联地理编码 — 依次使用精选来源、CHGIS、Wikidata 和 Mapbox，只接受明确的匹配。如果地点是整个州而不是城市，该点会标记为“近似”。", "与另一应用的约定 — China History 只读：对每份文档进行双重校验、带来源标记的幂等写入、语义去重，以及测试与生产分离的数据库。", "可控的成本 — 按书籍统计令牌数和成本，每次分析前先估算（约每页 0.01 美元），并在 AWS 中设置带告警的预算。", "测试 — 后端 436 个测试，前端 153 个，智能体 24 个。"]}], "related": {"text": "它提取的数据为 China History 提供支持。", "cta": "查看 China History"}, "demoNote": "这是一个仅有只读权限的演示账号。"},
    },
  },
  cv: {
    title: "简历",
    subtitle: "工作经历、教育背景与技术栈。",
    download: "下载简历（PDF）",
    summary: "拥有 14 年以上经验的高级软件工程师，擅长端到端构建稳健、可扩展的 Web 应用，注重细节。专注于基于大语言模型（LLM）的 AI 解决方案：工具调用智能体、多智能体系统、RAG 与 MCP。主要使用 Python 和 TypeScript（React、Angular、Next.js、NestJS），部署在 AWS 上。习惯将项目推进到生产环境并长期稳定维护，指导初级开发者，注重团队协作。",
    experience: "工作经历",
    education: "教育背景",
    skills: "技术栈",
    languages: "语言能力",
    skillLabels: {"frontend": "前端", "backend": "后端", "databases": "数据库", "cloud": "云与 DevOps", "ai": "AI / 大模型", "testing": "测试", "other": "其他"},
    experienceItems: [
      {"title": "高级全栈工程师", "place": "自由职业 · 马德里", "period": "2026年5月 – 至今", "description": "独立设计、开发并部署四个自有产品，专注于 AI 解决方案。", "blocks": [{"heading": "", "items": ["Élite Trainer — 基于 React Native（Expo）的 AI 私人教练应用：在 Anthropic SDK 之上自研智能体，配备 12 个工具（工具调用），使用 Zod 校验，并按用户控制成本（计量 token、月度配额与单次请求上限）。NestJS API 以 Docker 容器运行于 AWS ECS Fargate，配合 API Gateway 与 Cognito，基础设施由 CDK 定义。", "Historical Documents Reader — AWS 无服务器应用（Lambda 上的 Python、Step Functions、DynamoDB、S3、CloudFront、Cognito），用 AI 阅读、翻译和分析书籍：基于 embedding 与 MongoDB Atlas 向量检索的 RAG、附带证据的历史节点提取，以及引用出处作答的智能体。用 Python 编写的 MCP 服务器，将书籍以只读工具的形式提供给 AI 助手。基础设施由 CDK 定义，通过 GitHub Actions 与 OIDC 持续部署。", "China History — 基于 LangGraph（NestJS）的多智能体系统，重现中国历史：历史学家智能体使用混合 RAG（向量检索加按年份、章节和坐标过滤），插画师智能体生成场景，监督者智能体审核结果并改进提示词。使用 Anthropic 与 OpenAI 模型。", "Zitytraining — 基于 Next.js、NestJS 和 MongoDB 的健身房管理平台：排课、客户、Stripe 支付与账务；使用 Jest 和 Playwright 测试。", "架构 — 独立设计每个产品的完整架构：前端、API、AI 智能体、数据、基础设施即代码与 CI/CD。"]}], "tech": ["TypeScript", "Python", "React", "React Native", "Next.js", "NestJS", "Claude API", "LangGraph", "MongoDB Atlas", "DynamoDB", "AWS Lambda", "Step Functions", "ECS Fargate", "AWS CDK", "Docker", "GitHub Actions", "Stripe"], "pdf": {"note": "更多详情、演示与代码请见 dgalreina.com。"}},
      {"title": "高级全栈工程师", "place": "Scriptum-AI · 马德里", "period": "2025年2月 – 2026年5月", "description": "面向法律领域的生产级 AI 应用，通过 API 集成大语言模型。", "blocks": [{"heading": "", "items": ["Leonardo（庭审分析） — Python 后端（FastAPI），使用 Celery 与 RabbitMQ worker。通过 AssemblyAI 转写音视频，识别发言人，并借助 Anthropic SDK 调用 Claude 分析庭审，按分析类型（协议、期限、法律分析）使用不同提示词。生成 PDF 和 Word 报告。前端使用 React。", "Veritas（法律智能体） — Python API（FastAPI），调用 Claude 分析判决、案件与合同。", "Scriptum Contract（合同比对） — Next.js 前端与 NestJS API，调用 AWS Lambda 函数比对和分类文档。使用 Keycloak 认证并记录安全日志。", "支付网关 — 基于 NestJS 与 Stripe 的服务：套餐、token 购买与余额。", "架构 — 设计支付网关架构，并参与 Scriptum Contract 及其他 AI 应用的架构设计。", "DevOps — 服务 Docker 化，通过 GitHub Actions 持续部署到 AWS。"]}], "tech": ["Python", "FastAPI", "Celery", "RabbitMQ", "Claude API", "AssemblyAI", "React", "Angular", "Next.js", "NestJS", "MongoDB", "Neo4j", "AWS Lambda", "Keycloak", "Stripe", "Docker", "GitHub Actions"]},
      {"title": "高级全栈工程师", "place": "Nexplore (Dimática) · 马德里 · 客户 Nexplore US 与 Hotchief Germany", "period": "2020年12月 – 2025年2月", "description": "高性能 3D 可视化平台，用于管理点云、3D 模型和正射影像等大规模数据集。", "blocks": [{"heading": "主要贡献", "items": ["Python 后端：开发 REST API 接口，管理文档、3D 模型及其数据。", "在团队中担任技术负责人，指导初级开发者。", "设计并实现测量工具、体积计算和高级元素映射等核心功能。", "优化浏览器端（Three.js）大规模 3D 数据集的渲染与性能。", "与美国和德国的国际团队在完全远程的环境中协作。"]}], "tech": ["Angular", "Python", "React", "Three.js", "Node.js", "MongoDB", "WebGL"]},
      {"title": "全栈工程师", "place": "Mapfre (Capgemini) · 马德里", "period": "2019年10月 – 2020年12月", "description": "NSEc 车辆管理系统：从需求分析开始从零构建内部应用。主导 Angular 前端开发，集成 REST 与 SOAP 服务，并参与 Java (Spring) 后端开发，采用 Scrum 敏捷流程。", "tech": ["Angular", "Java", "Spring", "REST/SOAP", "JUnit"]},
      {"title": "DSD 中国团队协调员", "place": "DigitalSmileDesign · 马德里", "period": "2018年7月 – 2019年10月", "description": "日常协调上海设计团队的工作，经常前往上海办公室进行培训与管理，在中文环境中工作。", "tech": ["Visual Basic"], "pdf": {"tech": []}},
      {"title": "全栈工程师", "place": "Vintegris · 马德里 · 客户 BBVA", "period": "2015年7月 – 2018年7月", "description": "BBVA 核心安全系统：迁移至由 Kubernetes 部署和管理的微服务架构，使用 Jenkins 持续集成，为关键安全组件开发新功能，维护 SQL 与 MongoDB 数据库，并使用 Vaadin 构建内部配置工具。", "tech": ["Java", "Spring", "Kubernetes", "Jenkins", "MongoDB", "SQL", "Angular"]},
      {"title": "图形开发工程师", "place": "Continex · 马德里 · 客户 Nolve", "period": "2015年3月 – 2015年7月", "description": "开发支持 FreeType 字体的自研图形库以取代 SDL，提升渲染的灵活性与性能。", "tech": ["C/C++", "SDL", "FreeType"], "pdf": {"tech": []}},
      {"title": "Web 开发者", "place": "自由职业 · 马德里与伦敦", "period": "2013年8月 – 2015年3月", "description": "为客户和个人项目开发网站与 Web 应用，负责从开发到部署的全过程。", "tech": ["HTML", "CSS", "JavaScript"], "pdf": {"tech": []}},
      {"title": "Unity 开发者与技术美术", "place": "Topcells · 中国上海", "period": "2012年7月 – 2013年6月", "description": "开发 2D/3D 互动应用：使用 Unity3D 实现游戏系统，制作并集成实时 2D/3D 资源。", "tech": ["Unity3D", "C#"], "pdf": {"tech": []}},
      {"title": "计算机工程师与平面设计师", "place": "西班牙驻上海总领事馆 · 中国上海", "period": "2010年12月 – 2011年10月", "description": "负责 IT 基础设施、服务器、网络与网站，并为会议和活动提供技术支持，工作环境国际化。", "tech": []},
    ],
    educationItems: [
      {"title": "计算机工程学士", "place": "巴利亚多利德大学 (UVA)", "period": "", "description": "毕业论文以优异成绩通过。", "tech": []},
      {"title": "电子游戏开发硕士", "place": "马德里康普顿斯大学 (UCM)", "period": "", "description": "", "tech": []},
    ],
    languageItems: [
      {"name": "西班牙语", "level": "母语"},
      {"name": "英语", "level": "C1"},
      {"name": "中文", "level": "高级 · HSK 4 (B1)，已获 HSK 3 证书"},
    ],
  },
  contact: {
    title: "联系",
    text: "有项目或职位机会？给我发邮件，我会尽快回复。",
    email: "发送邮件",
  },
};
