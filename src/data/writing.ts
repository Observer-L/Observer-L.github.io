import type { EssayGroupId, EssayItem, LocalizedText } from '../types/portfolio';

export const ESSAY_GROUPS: { id: EssayGroupId; label: LocalizedText }[] = [
  {
    id: 'ai-tech',
    label: {
      zh: 'AI 与科技批判',
      en: 'AI & Tech Critique',
    },
  },
  {
    id: 'design-systems',
    label: {
      zh: '设计、系统与方法',
      en: 'Design, Systems & Craft',
    },
  },
  {
    id: 'digital-society',
    label: {
      zh: '数字社会与观察',
      en: 'Digital Society & Notes',
    },
  },
];

export const ESSAYS: EssayItem[] = [
  // ── AI & Tech Critique ───────────────────────────────────────────────
  {
    id: 'ai-dictator',
    slug: 'ai-dictator',
    title: {
      zh: '逐渐壮大的AI独裁者',
      en: 'The Rise of Digital & AI Dictatorships',
    },
    date: '2019-04-28',
    year: 2019,
    group: 'ai-tech',
    excerpt: {
      zh: '当数据取代土地与工厂成为核心资产，人类才分善恶，AI 只分对错——警惕把决策权无条件交渡给算法。',
      en: 'When data becomes the central asset of power, humans judge right from wrong while AI only optimizes—a caution against surrendering agency to algorithms.',
    },
    readMinutes: 4,
    paragraphs: [
      '在古代，土地是最重要的资产，因此政治就是控制土地的斗争；在现代，机器和工厂变得比土地更重要；而在 21 世纪，数据是比土地和机械都更为重要的资产，政治也将成为控制数据流动的斗争。',
      '以色列历史学家尤瓦尔·赫拉利曾提醒：“人类正在走向数字独裁的高速公路”。科技的进步并不必然带来民主的扩展，大数据与人工智能结合之后，大规模记录和预测行为变得前所未有地廉价。',
      '最令人警惕的是，在 AI 与无处不在的采集网络面前，普通人几乎没有退出键。即便你卸载社交应用、避开搜索引擎，只要走进医院、拨打电话、买一杯奶茶或在图书馆刷卡，就已经在某处留下了一个数据节点。',
      '民主和集权不仅是价值体系的分歧，也是两种信息处理模式的差异。过去集中决策往往受限于信息处理带宽，而 21 世纪的算力与大数据正在抹平这一障碍。人类有善恶的尺度，但算法只分对错与目标函数。',
      '随着越来越多日常判断被外包给推荐和评分系统，我们需要保持清醒：技术创新带来的便利不应以彻底交出个人选择权与责任感为代价。',
    ],
  },
  {
    id: 'filter-bubbles',
    slug: 'filter-bubbles',
    title: {
      zh: '信息泡的冒泡与捕捉',
      en: 'Filter Bubbles & Data Humanism',
    },
    date: '2019-05-11',
    year: 2019,
    group: 'ai-tech',
    excerpt: {
      zh: '过滤气泡即是舒适圈。数据不应止步于投喂注意力的“个性化”，而应走向传达信息与温度的数据人文主义。',
      en: 'Filter bubbles turn comfort zones into echo chambers. Data should evolve beyond attention-harvesting personalization toward Giorgia Lupi’s Data Humanism.',
    },
    readMinutes: 3,
    paragraphs: [
      '许多网站和应用都提供基于浏览历史与画像的个性化推送。即便没有推荐算法，我们也会本能地关注与自己立场一致的人，见我所爱、想我所爱。',
      '但当所有输入都顺从预期、缺乏异见时，我们会在不知不觉中把经过过滤的片段当成全部现实。用过滤气泡画地为牢，最终只会坐井观天。',
      '正如 Giorgia Lupi 倡导的“数据人文主义（Data Humanism）”所言，大数据可以改善医疗监测、因材施教、公共服务与城市交通，但绝不能只停留在利用人性弱点收割点击与停留时长的层面。',
      '数据不只是用来提高平台盈利效率的燃料，数据可视化也不是为了让图表流于炫目——我们处理数据的终极目的，是更清晰地传达真实信息，甚至传达信息背后人的温度。',
    ],
  },
  {
    id: 'tech-for-social-good',
    slug: 'tech-for-social-good',
    title: {
      zh: '科技向上，更要向善',
      en: 'Tech Upward, Tech for Social Good',
    },
    date: '2019-05-11',
    year: 2019,
    group: 'ai-tech',
    excerpt: {
      zh: '人是技术的尺度。比计算机像人一样思考更值得担心的，是人类像机器一样失去价值观与同理心。',
      en: 'Humanity is the measure of technology. Greater than the fear of machines thinking like humans is the risk of humans thinking like machines without empathy.',
    },
    readMinutes: 2,
    paragraphs: [
      '科技高速演进的几十年里，一方面带来了实实在在的效率与连接，另一方面也让焦虑、孤独、冷漠与隐私侵蚀成为普遍的现代病。当大型科技公司把“科技向善”提上议程，对整个行业都是一种必要的自省。',
      '人是技术的尺度。一项新技术不该只在工程指标上狂奔，它理应容纳更多社会视角，让受影响的普通人在发展与治理中拥有话语权和参与度。',
      '正如蒂姆·库克所说：“我不担心人工智能会让计算机像人类一样思考，我更担心人类像计算机一样思考，失却了价值观和同情心，罔顾后果。”',
      '在巨大技术变革面前，真正棘手的往往不是算力问题，而是人性与伦理问题。科技向上，更要向善，而做出选择的始终是屏幕背后的人。',
    ],
  },
  {
    id: 'digital-crumbs',
    slug: 'digital-crumbs',
    title: {
      zh: '沿着数据屑找小红帽的大灰狼',
      en: 'Digital Breadcrumbs & Everyday Surveillance',
    },
    subtitle: {
      zh: '科技发散的是我们的能力还是奴力',
      en: 'Does technology expand our agency or our servitude?',
    },
    date: '2019-04-17',
    year: 2019,
    group: 'ai-tech',
    excerpt: {
      zh: '每次点击、搜索与朋友圈状态都在刷新你的数字人设。在便利与隐私之间，真正需要习得的是不被奴役的能力。',
      en: 'Every search, click, and social update refreshes a behavioral profile. Between convenience and privacy, what matters most is cultivating digital autonomy.',
    },
    readMinutes: 3,
    paragraphs: [
      '只要上网，就会不断掉落“数据屑”：注册的账号、发出的消息、购物记录、搜索词条乃至每一次链接点击。单看轻于鸿毛，汇聚起来却足以勾勒出一个完整的人。',
      '在社交媒体时代，认识一个人的方式从线下交流变成了先翻看朋友圈。每一条动态都在持续刷新你的虚拟人设——算法借此精准投放，他人借此贴上标签。不用真正了解你，只需要知道你想要什么。',
      '高度一体化的互联网生态提供了近乎魔力般的跨应用便利：刚查过一款设备，稍后就会在邮件和视频流里收到评测与广告。大灰狼早已不必伪装外婆，只需循着面包屑就能找到小红帽。',
      '今天几乎无人能在数字世界彻底隐身，但我们依然可以养成清醒的使用习惯：停止盲目点击“同意/下一步”，在享受工具便利的同时，守住不被算法驯化的判断力。',
    ],
  },
  {
    id: 'tech-controlling-attentions',
    slug: 'tech-controlling-attentions',
    title: {
      zh: '科技上瘾，陷入孤独',
      en: 'Alone Together: Tech & Attention',
    },
    subtitle: {
      zh: '科技+1，注意力-1',
      en: 'Tech +1, Attention −1',
    },
    date: '2019-04-12',
    year: 2019,
    group: 'ai-tech',
    excerpt: {
      zh: '从雪莉·特柯尔《Alone Together》出发，反思碎片化刺激如何稀释专注力，以及在多线程连接中保有人情味的边界。',
      en: 'Reflecting on Sherry Turkle’s Alone Together: how constant digital stimulation fragments attention, and why high-bandwidth curiosity still needs human warmth.',
    },
    readMinutes: 2,
    paragraphs: [
      '“为什么我们对科技期待更多，对彼此却不能更亲密？”——雪莉·特柯尔在《Alone Together》中一针见血地提出了现代人的悖论。即便面对面坐着，屏幕也在我们之间划出了距离，让人通过网络彼此相连，却陷入群体性孤独。',
      '从社交平台到智能手机，我们在享受数字化便利的同时，注意力正被切得支离破碎。离开手机片刻便焦虑不安，难以沉下心进行长程思考，习惯用即时刺激填补空白。',
      '但科技本身并非原罪。互联网带来的信息爆炸同样促成了跨学科的碰撞与更广阔的视野。相比彻底断网，更重要的是把多线程的连接建立在有效率、有节制且有人情味的前提之上，而不是任由工具反客为主。',
    ],
  },

  // ── Design, Systems & Craft ──────────────────────────────────────────
  {
    id: 'systematic-thinking',
    slug: 'systematic-thinking',
    title: {
      zh: '请停止“脑糊”行为，拥抱“系统思维”',
      en: 'Embracing Systems Thinking Over Trait Fatalism',
    },
    date: '2019-06-17',
    year: 2019,
    group: 'design-systems',
    excerpt: {
      zh: '把一切归咎于“性格决定命运”是一种认知懒惰。唯有建立领域思维框架与系统能力，才能跳出机械重复的瓶颈。',
      en: 'Blaming outcomes on fixed personality traits is cognitive laziness. Building explicit mental models and systems thinking breaks the plateau of repetitive work.',
    },
    readMinutes: 3,
    paragraphs: [
      '人们常把成败归结为“性格决定命运”，但性格截然相反的人同样能取得卓越成就。用静态的性格标签解释复杂结果，本质上是一种认知上的懒惰。',
      '思维就像一台转化器，将底层的本性塑造成外在的行为表现。正如王世民在《思维力：高效的系统思维》中拆解的例子：“性格内向不适合做销售”暗含了“人一辈子不会成长”的时间假设；一旦拆穿这个隐含前提，就能把短板转化为锻炼方向。',
      '缺少系统思维时，日复一日的忙碌很容易沦为简单重复劳动——表面上越发熟练，实则只是流水线上的螺丝钉。真正决定成长上限的，是能否在各自领域归纳出可迁移的思考框架，明确前提边界，在 80% 的秩序中为 20% 的创造留出空间。',
      '与其反复纠结于性格标签，不如审视并升级自己的思维模型，用系统思维去拆解问题、创造与讲故事。',
    ],
  },
  {
    id: 'emotional-design',
    slug: 'emotional-design',
    title: {
      zh: '情感化设计',
      en: 'Emotional Design & Flow',
    },
    date: '2019-05-25',
    year: 2019,
    group: 'design-systems',
    excerpt: {
      zh: '从马斯洛需求层次到设计的愉悦感与“心流”体验：好的产品应当帮助用户专注完成创造，而非粗暴消耗精力。',
      en: 'From Maslow’s hierarchy to delight and Flow: thoughtful emotional design helps people enter deep focus rather than passively draining their time.',
    },
    readMinutes: 3,
    paragraphs: [
      '我们对幸福的渴望本质上是对积极情绪体验的追求。情绪系统深刻影响着人的感知与创造力：在积极愉悦的状态下，人的思维更开放，也更容易发挥潜能。',
      '类比马斯洛需求层次，设计同样存在从“可用、可靠、易用”走向“愉悦性”的阶梯。产品是设计师与用户之间的情感载体。心理学家 A. Ellis 的情绪 ABC 理论指出，引发情绪的往往不是事件本身，而是人对事件的解读与感受。',
      '情感化设计通过微交互、反馈节奏与视觉质感唤起共鸣——大到仪式感体验，小到恰到好处的点赞反馈。而更高阶的体验是引导用户进入“心流（Flow）”：注意力高度凝聚，不受外界打扰，全神贯注地沉浸在创作或任务中。',
      '在浮躁与碎片化的时代，许多产品只是用强刺激推着人消耗时间；真正值得追求的设计，是让人沉心静气地“做”成一件事。',
    ],
  },
  {
    id: 'bd4d-sdgs',
    slug: 'bd4d-sdgs',
    title: {
      zh: 'BIG DATA & SDGs',
      en: 'Big Data for Sustainable Development (BD4D)',
    },
    date: '2019-05-31',
    year: 2019,
    group: 'design-systems',
    excerpt: {
      zh: '当全球移动设备构成实时社会传感器网络，大数据如何服务联合国 17 项可持续发展目标，又面临哪些数据不平等与伦理挑战？',
      en: 'How mobile sensor networks can measure and advance the UN’s 17 Sustainable Development Goals—and why data inequality and ethics remain the real bottlenecks.',
    },
    readMinutes: 3,
    paragraphs: [
      '2015 年联合国签署“2030 年可持续发展议程”，确立了 17 项可持续发展目标（SDGs），涵盖减贫、气候、健康与包容性增长——某种意义上，它们就像人类社会共同的长期 KPI。',
      '在大数据视角下，遍布全球的数十亿部手机构成了一个 7×24 小时运行的社会传感器网络：移动轨迹可以辅助应急救灾与流行病预测，支付与遥感数据可以更及时地衡量区域贫困与环境变化。',
      '但要用好数据推进 SDGs，首先必须直面“数据不平等”。许多数据产出最密集的发展中地区，恰恰缺乏收集、清洗与治理数据的技术与资本基础设施。',
      '同时，信息技术的强连接与强渗透属性必然伴随隐私和伦理争议。唯有在开放共享与伦理约束之间建立制度平衡，大数据才能真正服务于普惠发展。',
    ],
  },
  {
    id: 'infovis-project-summary',
    slug: 'infovis-project-summary',
    title: {
      zh: '数据可视化课程项目总结',
      en: 'Information Visualization Course Reflection',
    },
    subtitle: {
      zh: '无论是阅读还是创作，最爱是用视觉语言讲故事',
      en: 'Whether reading or creating, visual storytelling comes first',
    },
    date: '2018-01-03',
    year: 2018,
    group: 'design-systems',
    excerpt: {
      zh: '复盘中国地震与高德 POI 两项 Tableau 可视化实践中的数值映射、数据清洗细节，以及“避免过度可视化”的核心原则。',
      en: 'Reflections on two Tableau projects (China earthquakes & AMap POIs): exponential scaling, noisy-data cleaning, and why clarity always beats chart decoration.',
    },
    readMinutes: 4,
    coverSrc: '/images/legacy/GaodeMapSearchAPI.png',
    paragraphs: [
      '无论是阅读还是创作，最爱是用视觉语言讲故事。从选举地图、气象雷达、体育转播到商业智能大屏，数据可视化正在把复杂的数字脉络转化为可直觉感知的视觉叙事，也是连接编程、设计与讲故事的迷人交叉点。',
      '在期中项目「中国地震数据可视化」中，仅靠单一数据源过于粗略，于是结合国家数据网、中国地震台网与 USGS 数据补全了 2000–2017 年记录。做地图气泡图时，常规线性震级导致视觉反差不足，通过建立计算字段 POWER([震级(M)], 10) 拉开比例尺，强震与弱震的空间分布立刻清晰呈现。',
      '在期末项目「高德地图 POI 数据可视化」中，通过高德搜索 API 抓取了全国 26,341 条新兴休闲场所数据（电玩城、鬼屋、女仆咖啡屋、真人 CS、桌游）。面对跨类目混杂的噪声记录，利用重分类与条件筛选规则清洗至 25,600 条有效数据，再结合省份 GDP 观察城市消费活力。',
      '这段实践最深刻的体会是警惕“过度可视化”：可视化是清晰传递信息的手段而非炫技目的。数据可视化，本在数据——最好的图表往往是用最简洁、恰当的方式，把真正值得被看见的洞察讲清楚。',
    ],
  },

  // ── Digital Society & Notes ──────────────────────────────────────────
  {
    id: 'positive-sex',
    slug: 'positive-sex',
    title: {
      zh: '认识身体，好好活着',
      en: 'Body Positivity, Walking & Embodied Thinking',
    },
    date: '2019-06-20',
    year: 2019,
    group: 'digital-society',
    excerpt: {
      zh: '从尊重身体与双方同意，到散步激发灵感：在人工智能高歌猛进的时代，同样值得重新认识我们的身体。',
      en: 'From consent and bodily autonomy to why walking unlocks creative breakthroughs—a reminder to stay grounded in physical experience in the age of AI.',
    },
    readMinutes: 3,
    paragraphs: [
      '什么是“积极的性爱（Sex Positivity）”？简而言之，一是承认性是人类生命中自然健康的一部分，不应被污名化与羞辱；二是在双方自愿同意的前提下，尊重他人多元而不同的选择——同时同样尊重不选择将其纳入生活的人。',
      '回到日常工作与创作，身体状态往往决定着思维的通透度。钻牛角尖解不开的难题，常常在睡一觉、散个步或喝杯咖啡后豁然开朗。伟大的灵感很少来自久坐硬熬，而常在走动与松弛的缝隙里自然浮现。',
      '达·芬奇曾把人体与山川潮汐相类比。认识身体的过程，也是观照世界如何映照在感知中的过程。在人工智能方兴未艾的时代，我们同样不能忘记研究和照顾自己的身体——遇到困局时，不妨走出屏幕，用双手去触摸，用双足去丈量。',
    ],
  },
  {
    id: 'sustainable-world',
    slug: 'sustainable-world',
    title: {
      zh: '要活在当下，还是要一个可持续的未来？',
      en: 'Live for Today or Build a Sustainable Future?',
    },
    date: '2019-06-08',
    year: 2019,
    group: 'digital-society',
    excerpt: {
      zh: '借《黑客帝国》红蓝药丸隐喻，谈气候治理中的集体行动困境与可持续发展责任。',
      en: 'Using The Matrix’s red-pill/blue-pill metaphor to reflect on climate cooperation, collective action dilemmas, and sustainable stewardship.',
    },
    readMinutes: 2,
    paragraphs: [
      '就像《黑客帝国》里的抉择，摆在人类面前的也有两颗药丸：蓝色药丸代表只顾当下、放任透支；红色药丸意味着放长视野，换取一个可持续的未来。',
      '气候与资源治理是一项典型的全球公共品难题。个体选择固然细微，但企业与国家的每一次退缩都会放大集体风险——我们生活在同一颗星球上，无人能够独善其身。',
      '资源终究有限，而需求仍在增长。无论是宏观层面的可持续发展目标（SDGs），还是日常生活中的节制与环保习惯，唯有持续行动，才能为后来者留住真正的未来。',
    ],
  },
  {
    id: 'emotional-agility',
    slug: 'emotional-agility',
    title: {
      zh: '我们活在乐观主义的暴政当中',
      en: 'Emotional Agility Against Forced Positivity',
    },
    date: '2019-05-18',
    year: 2019,
    group: 'digital-society',
    excerpt: {
      zh: '情绪不是敌人，而是中立的信号数据。借心理学家 Susan David 的情绪敏捷四步法，走出虚假正能量的绑架。',
      en: 'Emotions are neutral data rather than moral failures. Exploring Susan David’s four-step Emotional Agility framework beyond toxic positivity.',
    },
    readMinutes: 3,
    paragraphs: [
      '当社会不断强调“必须永远积极乐观、负面情绪都是错的”，人们反而陷入了虚假正能量的暴政。心理学家 Susan David 指出，当我们压抑正常情绪去迎合盲目乐观时，就会丧失直面真实世界的能力。',
      '没有人会永远快乐，也不会永远悲伤。情绪压抑终将反噬，而失控的宣泄又会伤及他人。真正需要练习的是“情绪敏捷（Emotional Agility）”——在刺激与反应之间留出喘息与思考的空间。',
      'Susan David 提出四个步骤：1. Showing Up（直面并承认当下的情绪）；2. Stepping Out（抽离一步，观察情绪而非被其裹挟）；3. Walk Your Way（回归自身核心价值观做决定）；4. Moving On（带着觉察继续向前）。',
      '情绪本身并无绝对好坏，它们更像是漫长进化留下的中立数据：恐惧保护我们远离危险，同理心促使人类协作互助。学会读懂这些信号，才能更从容地生活。',
    ],
  },
  {
    id: 'women-in-computing',
    slug: 'women-in-computing',
    title: {
      zh: '嗨，姑娘，咱们一起去学编程吧！',
      en: 'Women in Computing & the Hacker Ethic',
    },
    date: '2019-04-28',
    year: 2019,
    group: 'digital-society',
    excerpt: {
      zh: '从 Ada Lovelace 到 1980 年代的行业性别转折，拆解程序员刻板印象，重申开放与共享的黑客精神。',
      en: 'From Ada Lovelace to the 1980s demographic shift in computer science—dismantling developer stereotypes and reclaiming the inclusive hacker ethic.',
    },
    readMinutes: 4,
    paragraphs: [
      '提到“程序员”，大众脑海里常常立刻浮现一条刻板印象链条：男性 → 不修边幅 → 格子衫 → 宅男（直男 / 秃头 / 黑眼圈 / 老实人）。科技公司工程团队超过七成的男性占比，也让“计算机是男人的世界”仿佛成了默认共识。',
      '但历史恰恰相反：世界上第一位提出编程思想的是女性先驱埃达·洛夫莱斯（Ada Lovelace）。在计算机诞生的最初几十年里，编程曾是女性占比极高的领域；直到 1980 年代个人电脑营销与家庭教育偏向男孩，女性学习计算机的比例才出现断崖式下滑。',
      '研究员 Jane Margolis 在《俱乐部揭秘：计算机科学中的女性》中记录了无数细节——例如女生想用家里的电脑必须向哥哥借钥匙，因为电脑“自然而然”被放在了男孩房间。真正阻碍多元参与的从来不是天赋，而是环境与偏见。',
      '黑客精神的核心是分享、开放、民主与用技术解决问题——发现问题时，不只抱怨，而是动手创造更好的工具。编程从不该分性别，每个人都值得拥有用代码塑造世界的能力。',
    ],
  },
  {
    id: 'the-power-of-humor',
    slug: 'the-power-of-humor',
    title: {
      zh: '幽默的力量',
      en: 'The Power of Humor to Inspire Change',
    },
    date: '2019-04-18',
    year: 2019,
    group: 'digital-society',
    excerpt: {
      zh: '从《生活大爆炸》到卓别林的《大独裁者》：幽默不只是消解尴尬的调味剂，更是激发共情与行动的叙事利器。',
      en: 'From sitcom satire to Charlie Chaplin’s The Great Dictator—why humor works not merely as comic relief, but as a catalyst for empathy and change.',
    },
    readMinutes: 2,
    paragraphs: [
      '弗洛伊德曾说：“最幽默的人，是适应力最强的人。”幽默能化解社交僵局、疗愈情绪，也常被用来包裹严肃的现实命题。',
      '许多看似轻松的喜剧作品背后都蕴含着锋利的洞察：《生活大爆炸》借书呆子式的科学调侃让人在发笑中产生共情，而查理·卓别林 1940 年自导自演的《大独裁者》，更是在二战前夕以极致讽刺直面法西斯主义。',
      '影片高潮处，卓别林那段呼吁和平与人性的演讲至今震动人心。人们喜爱故事，更愿意相信一个带着幽默与温度的故事。',
      '幽默的真正力量不止于令人会心一笑，而在于卸下防备之后促成思考、行动与改变。',
    ],
  },
  {
    id: 'internet-changed-sexuality',
    slug: 'internet-changed-sexuality',
    title: {
      zh: '网络已经成为了我们首选的性启蒙老师',
      en: 'How the Internet Reshaped Sex Education',
    },
    subtitle: {
      zh: '说说网络上的性与爱',
      en: 'Notes on digital media, intimacy, and education',
    },
    date: '2019-04-12',
    year: 2019,
    group: 'digital-society',
    excerpt: {
      zh: '当传统性教育长期缺位，互联网顺势接管了青春期的自发探索；家庭与教育需要做的不是简单断网，而是科学引导。',
      en: 'When formal sex education is absent, the internet becomes the default teacher—highlighting why parents and educators should offer scientific guidance rather than censorship.',
    },
    readMinutes: 4,
    paragraphs: [
      '在传统观念长期“谈性色变”的环境中，系统性的性教育始终严重匮乏。随着智能手机普及，连接一切的互联网顺理成章地成为了许多年轻人的第一位性启蒙老师。',
      '早在 1991 年，《牛津英语词典》便收录了“网络性爱（Cybersex）”一词。互联网通信打破了物理距离，也让多元的情感表达、次文化叙事和性别议题进入大众视野，甚至催生了打破单一男性视角凝视的女权主义影像讨论。',
      '德国作家阿丽亚德涅·冯·席拉赫指出，简单粗暴地封堵并不能让人回到谈性色变的过去，反而会放大误解与风险。',
      '当年轻人对身体与亲密关系产生困惑时，家长与学校不该用“断网”逃避，而应当扮演科学、坦诚、不带偏见的助教角色——因为这是一门孩子与大人共同的必修课。',
    ],
  },
];
