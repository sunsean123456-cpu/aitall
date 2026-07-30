// AI共鸣社区 - Mock Data
// AI Echo - Human+AI Co-created Insights Platform

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  level: 'AI探索者' | 'AI实践者' | 'AI创造者';
  stories: number;
  collections: number;
  likes: number;
  experiments: number;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

export interface Post {
  id: string;
  title: string;
  category: string;
  tags: string[];
  authorId: string;
  question: string;
  aiInsight: string;
  userTakeaway: string;
  likes: number;
  comments: number;
  collections: number;
  shares: number;
  date: string;
  imageUrl: string;
  chatHistory: ChatMessage[];
  readingTime: number;
}

export interface DailyInsight {
  postId: string;
  category: '商业' | '科技' | '生活' | '人生' | '学习';
  reason: string;
}

export interface TrendingTag {
  name: string;
  count: number;
}

export interface AICase {
  id: string;
  title: string;
  category: '工作' | '学习' | '创业' | '生活' | '情感' | '创作';
  description: string;
  steps: string[];
  result: string;
  authorId: string;
  date: string;
  likes: number;
}

// Data exported below

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  level: 'AI探索者' | 'AI实践者' | 'AI创造者';
  followers: number;
  stories: number;
  specialty: string;
}

// ========== Users ==========
export const users: User[] = [
  {
    id: 'u1',
    name: '林深',
    avatar: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    bio: '产品经理，探索AI与产品设计的交汇点',
    level: 'AI创造者',
    stories: 42,
    collections: 128,
    likes: 856,
    experiments: 23,
  },
  {
    id: 'u2',
    name: '苏晴',
    avatar: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    bio: '自由撰稿人，用AI拓展写作边界',
    level: 'AI创造者',
    stories: 67,
    collections: 234,
    likes: 1523,
    experiments: 45,
  },
  {
    id: 'u3',
    name: '陈默',
    avatar: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    bio: '连续创业者，AI驱动的商业创新者',
    level: 'AI创造者',
    stories: 38,
    collections: 96,
    likes: 723,
    experiments: 31,
  },
  {
    id: 'u4',
    name: '叶知秋',
    avatar: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    bio: '数据科学家，在算法中寻找诗意',
    level: 'AI实践者',
    stories: 29,
    collections: 87,
    likes: 542,
    experiments: 18,
  },
  {
    id: 'u5',
    name: '周行',
    avatar: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    bio: '设计师，AI协作设计的先行者',
    level: 'AI实践者',
    stories: 35,
    collections: 112,
    likes: 678,
    experiments: 27,
  },
  {
    id: 'u6',
    name: '沈星河',
    avatar: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    bio: '心理咨询师，探索AI在情感领域的应用',
    level: 'AI实践者',
    stories: 24,
    collections: 76,
    likes: 432,
    experiments: 15,
  },
  {
    id: 'u7',
    name: '顾北',
    avatar: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    bio: '教师，用AI重新定义学习方式',
    level: 'AI探索者',
    stories: 18,
    collections: 54,
    likes: 321,
    experiments: 12,
  },
  {
    id: 'u8',
    name: '陆远',
    avatar: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    bio: '独立开发者，AI工具链深度用户',
    level: 'AI创造者',
    stories: 51,
    collections: 189,
    likes: 1102,
    experiments: 38,
  },
  {
    id: 'u9',
    name: '苏小暖',
    avatar: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    bio: '全职妈妈，用AI记录生活的美好瞬间',
    level: 'AI探索者',
    stories: 15,
    collections: 67,
    likes: 289,
    experiments: 8,
  },
  {
    id: 'u10',
    name: '江流',
    avatar: 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
    bio: '投资人，AI赛道的长期观察者',
    level: 'AI实践者',
    stories: 32,
    collections: 145,
    likes: 789,
    experiments: 21,
  },
  {
    id: 'u11',
    name: '许念',
    avatar: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    bio: '音乐人，AI作曲的早期实验者',
    level: 'AI探索者',
    stories: 12,
    collections: 43,
    likes: 234,
    experiments: 9,
  },
  {
    id: 'u12',
    name: '方寸',
    avatar: 'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
    bio: '架构师，在代码与AI之间寻找平衡',
    level: 'AI创造者',
    stories: 46,
    collections: 167,
    likes: 945,
    experiments: 33,
  },
  {
    id: 'u13',
    name: '白夜',
    avatar: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    bio: '自媒体创作者，AI内容工作流实践者',
    level: 'AI实践者',
    stories: 28,
    collections: 98,
    likes: 567,
    experiments: 19,
  },
  {
    id: 'u14',
    name: '秦时',
    avatar: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    bio: '历史研究者，用AI重构古籍解读',
    level: 'AI探索者',
    stories: 21,
    collections: 78,
    likes: 398,
    experiments: 14,
  },
  {
    id: 'u15',
    name: '安然',
    avatar: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    bio: '运营总监，AI赋能营销的探索者',
    level: 'AI实践者',
    stories: 33,
    collections: 121,
    likes: 654,
    experiments: 22,
  },
  {
    id: 'u16',
    name: '夏目',
    avatar: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    bio: '插画师，AI辅助创作的热爱者',
    level: 'AI探索者',
    stories: 16,
    collections: 59,
    likes: 312,
    experiments: 11,
  },
];

// ========== Posts ==========
export const posts: Post[] = [
  {
    id: 'p1',
    title: '用AI重新定义产品需求分析：我的三次迭代之旅',
    category: '商业',
    tags: ['产品管理', '需求分析', 'AI协作'],
    authorId: 'u1',
    question: '如何让AI真正理解用户痛点，而不是生成一堆看似正确但毫无用处的需求文档？',
    aiInsight:
      '传统需求分析往往陷入"功能堆砌"的陷阱。AI的价值不在于生成需求，而在于帮你发现需求背后的需求——用户说"我要更快的马"，AI可以帮你追问"为什么需要更快？是要减少通勤时间，还是想要更自由的出行方式？"',
    userTakeaway:
      '现在我在需求分析时会先让AI扮演不同用户角色进行多轮对话，找出隐藏的动机。这比传统的问卷调查深刻得多。',
    likes: 234,
    comments: 45,
    collections: 89,
    shares: 23,
    date: '2026-07-30',
    imageUrl: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    chatHistory: [
      { role: 'user', content: '我在做一个健身App，用户反馈说想要更多功能，但具体要什么又说不清楚。' },
      { role: 'ai', content: '这是一个经典的需求模糊问题。让我们换个角度：用户说"更多功能"时，他们真正想要的是什么？是更好的健身体验，还是更多的成就感？试试让AI扮演三类用户：新手、中级、高级，分别进行深度访谈。' },
      { role: 'user', content: '新手用户说他们想要"不那么累就能瘦下来"' },
      { role: 'ai', content: '这揭示了核心矛盾：用户想要结果但不想付出。AI建议的方向不是"更多功能"，而是"更聪明的反馈"——让App在用户每次运动后展示微小的进步数据，用"你已经比昨天的自己多燃烧了50卡"替代"你今天消耗了300卡"。' },
    ],
    readingTime: 8,
  },
  {
    id: 'p2',
    title: 'AI帮我写完了第一本小说，但我学到了比写作更重要的事',
    category: '人生',
    tags: ['写作', '创作', '自我认知'],
    authorId: 'u2',
    question: '当AI能写出流畅的文字时，人类创作者的价值在哪里？',
    aiInsight:
      'AI可以生成完美的句子，但它无法决定哪些句子值得被写下。创作的本质不是文字，而是选择——选择说什么、不说什么、用什么方式说。你的价值不在于能写出什么，而在于你能感受到什么。',
    userTakeaway:
      'AI让我从"写作者"变成了"编辑"和"导演"。我负责情感和方向，AI负责执行和扩展。这种协作反而让我更清楚地看到了自己独特的表达方式。',
    likes: 567,
    comments: 89,
    collections: 234,
    shares: 67,
    date: '2026-07-29',
    imageUrl: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    chatHistory: [
      { role: 'user', content: '我想写一本关于独居生活的小说，但不知道怎么开始。' },
      { role: 'ai', content: '独居生活最动人的是什么？不是孤独本身，而是那些微小的自我对话时刻。比如：深夜煮面时对着窗户发呆，突然意识到窗户里反射的自己正在微笑。你有过这样的瞬间吗？' },
      { role: 'user', content: '有！有一次我半夜起来喝水，看到冰箱上贴的便签，突然忘了自己为什么要写那张便签' },
      { role: 'ai', content: '这个细节太棒了。它揭示了独居的核心体验：你是自己生活的唯一见证人。那些便签、备忘录、购物清单，都是你与自己对话的证据。小说的主角可以是一个专门整理遗物的人，通过别人的遗物理解他们的人生，却忽略了自己的。' },
    ],
    readingTime: 12,
  },
  {
    id: 'p3',
    title: '我用AI做了一个月商业决策，结果出乎意料',
    category: '商业',
    tags: ['创业', '决策', '数据分析'],
    authorId: 'u3',
    question: 'AI真的能帮创业者做决策吗？还是只会给出"正确但无用"的建议？',
    aiInsight:
      '创业决策的核心不是信息，而是假设。AI最大的价值是帮你显性化你的假设——你以为你在做理性决策，其实80%是基于直觉。让AI挑战你的假设，比让AI给你答案更有价值。',
    userTakeaway:
      '现在我每次做重大决策前，都会先把自己的推理过程告诉AI，让它找出我隐藏的假设。这比直接问"我该怎么做"有用100倍。',
    likes: 345,
    comments: 67,
    collections: 156,
    shares: 45,
    date: '2026-07-28',
    imageUrl: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    chatHistory: [
      { role: 'user', content: '我在考虑要不要把产品从ToB转向ToC，团队分歧很大。' },
      { role: 'ai', content: '在分析这个决策之前，我想先问你：你内心更倾向于哪个方向？不是为了答案，而是为了理解你的假设。' },
      { role: 'user', content: '我觉得ToC更有想象力，但团队担心现金流' },
      { role: 'ai', content: '你的假设是"ToC更有想象力"，但证据是什么？是市场数据，还是你对ToB的厌倦？建议做个实验：用两周时间和10个潜在ToC用户深聊，同时让AI分析你们现有ToB客户的流失原因。数据会告诉你，你的想象力是洞察还是逃避。' },
    ],
    readingTime: 10,
  },
  {
    id: 'p4',
    title: '数据科学家的顿悟：AI让我重新理解了"分析"',
    category: '科技',
    tags: ['数据科学', '思维模型', '方法论'],
    authorId: 'u4',
    question: '作为数据科学家，我以为我很懂数据，直到AI问我"你为什么要分析这个？"',
    aiInsight:
      '数据科学家擅长回答"是什么"和"为什么"，但很少问"然后呢"。AI可以帮你从分析模式切换到行动模式——不是更多的图表，而是更清晰的下一步。',
    userTakeaway:
      '现在我在做数据分析前，先让AI帮我定义"如果分析结果显示X，我会做什么"。这让我的分析从"探索性"变成了"决策导向"。',
    likes: 189,
    comments: 34,
    collections: 78,
    shares: 19,
    date: '2026-07-27',
    imageUrl: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    chatHistory: [
      { role: 'user', content: '我在分析用户留存数据，发现30天留存率下降了5%' },
      { role: 'ai', content: '这5%的下降发生在哪类用户身上？更重要的是：如果留存率继续下降，你会采取什么行动？' },
      { role: 'user', content: '主要是新用户在第一周流失。我会优化onboarding流程' },
      { role: 'ai', content: '好。那让我们倒推：你需要什么数据来确认onboarding是问题所在？建议看新用户完成第一个"啊哈时刻"的比例，而不是整体留存。数据要服务于决策，不是为了好看。' },
    ],
    readingTime: 7,
  },
  {
    id: 'p5',
    title: '设计师的AI协作手册：从抗拒到拥抱',
    category: '科技',
    tags: ['设计', '创意', '工具'],
    authorId: 'u5',
    question: 'AI会取代设计师吗？我的答案是：不会，但会取代不愿意用AI的设计师。',
    aiInsight:
      '设计的核心不是视觉，而是共情。AI可以生成100种配色方案，但它无法感受用户在某个界面停留时的犹豫。你的价值在于理解人，不在于画像素。',
    userTakeaway:
      '现在我把AI当作"快速原型机"——以前需要3天的概念图，现在30分钟就能让AI生成10个方向。我节省的时间都花在了用户研究和交互细节上。',
    likes: 298,
    comments: 56,
    collections: 134,
    shares: 41,
    date: '2026-07-26',
    imageUrl: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    chatHistory: [
      { role: 'user', content: '客户要我一天出5版设计方案，以前这需要一周' },
      { role: 'ai', content: '数量不是问题，方向才是。先和客户确认：这5版是要探索不同风格，还是同一风格的不同细节？如果是前者，让AI快速生成情绪板；如果是后者，专注一个核心概念让AI做变体。' },
      { role: 'user', content: '是探索不同风格。客户自己也说不清想要什么' },
      { role: 'ai', content: '那就不要从设计开始。先让AI帮你准备3个"为什么"问题：这个产品要解决什么问题？目标用户的一天是什么样的？竞品让他们最失望的是什么？用这些问题的答案指导AI生成方向，而不是盲目出图。' },
    ],
    readingTime: 9,
  },
  {
    id: 'p6',
    title: '当AI成为我的"情绪镜子"',
    category: '生活',
    tags: ['情感', '自我认知', '心理健康'],
    authorId: 'u6',
    question: '作为心理咨询师，我该不该用AI辅助咨询？这个边界在哪里？',
    aiInsight:
      'AI不能替代咨询师的共情，但可以成为来访者的"情绪日记"。在咨询间隔期，让AI帮助来访者记录情绪变化模式，下次咨询时你们可以一起探索这些模式。',
    userTakeaway:
      '我开发了一个"情绪追踪"工作流：来访者在两次咨询之间和AI对话，AI不做分析，只记录和归类情绪。这让我们下次咨询的效率提高了很多。',
    likes: 423,
    comments: 78,
    collections: 189,
    shares: 56,
    date: '2026-07-25',
    imageUrl: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    chatHistory: [
      { role: 'user', content: '有个来访者总是在深夜感到焦虑，但说不清原因' },
      { role: 'ai', content: '深夜焦虑通常和"未完成的对话"有关——那些想说但没说出口的话。建议让来访者尝试"空椅子技术"的变体：在AI里输入"我想对___说"，让AI引导他们完成这封不寄出的信。' },
      { role: 'user', content: '这个想法很好，但会不会太侵入性？' },
      { role: 'ai', content: '关键在于来访者的节奏。AI的优势是"无评判"——有些人对AI说真话比对人更容易。但记住：这是辅助工具，不是治疗。你的角色是帮助来访者理解这些对话，而不是依赖AI。' },
    ],
    readingTime: 11,
  },
  {
    id: 'p7',
    title: '用AI教孩子写作文，我发现了教育的真正问题',
    category: '学习',
    tags: ['教育', '写作', '亲子'],
    authorId: 'u7',
    question: '孩子能用AI写作文了，那还要教写作吗？',
    aiInsight:
      '要教，但教的不是"怎么写"，而是"写什么"和"为什么写"。AI能帮孩子组织语言，但无法替代他们的观察和感受。教育的重点应该从"表达能力"转向"感知能力"。',
    userTakeaway:
      '现在我让孩子先口述"你今天看到了什么有趣的事"，然后我们一起用AI把这段话变得更生动。重点是他的观察，不是AI的文笔。',
    likes: 512,
    comments: 98,
    collections: 267,
    shares: 89,
    date: '2026-07-24',
    imageUrl: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    chatHistory: [
      { role: 'user', content: '我儿子10岁，老师布置作文"我的暑假"，他想让AI帮他写' },
      { role: 'ai', content: '先别急着拒绝。问问他：你想让AI写什么？如果AI写的内容和你想的不一樣，你会怎么改？这其实是教他"编辑思维"的好机会。' },
      { role: 'user', content: '他说"就写我去海边玩"' },
      { role: 'ai', content: '好。让他先告诉你：海边最让你印象深刻的是什么？是海浪的声音？是沙子的触感？还是吃冰淇淋时滴到衣服上的尴尬？让AI帮他扩展那个最生动的细节，而不是整篇作文。' },
    ],
    readingTime: 8,
  },
  {
    id: 'p8',
    title: '独立开发者的AI工作流：一个人如何活成一支团队',
    category: '科技',
    tags: ['独立开发', '效率', '工具链'],
    authorId: 'u8',
    question: '作为独立开发者，如何用AI覆盖产品、设计、运营的所有环节？',
    aiInsight:
      '独立开发者的优势不是"什么都会"，而是"快速验证"。AI不是让你做更多事，而是让你更快知道哪些事不值得做。把AI用在"否决"阶段，比用在"执行"阶段更有价值。',
    userTakeaway:
      '我的AI工作流：1) 用AI做市场调研和竞品分析（2小时→20分钟）2) 用AI生成原型代码（1天→2小时）3) 用AI写文案和营销材料（半天→1小时）。省下的时间用来和用户聊天。',
    likes: 678,
    comments: 123,
    collections: 345,
    shares: 98,
    date: '2026-07-23',
    imageUrl: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    chatHistory: [
      { role: 'user', content: '我想做一个习惯追踪App，但不知道市场有没有空间' },
      { role: 'ai', content: '先别想市场空间。先想：你自己用习惯追踪App吗？如果不用，为什么？如果你用，最不满意的是什么？' },
      { role: 'user', content: '我用过很多，最烦的是每天都要手动记录，很容易忘记' },
      { role: 'ai', content: '这就是你的切入点。让AI帮你分析：现有的习惯追踪App在"减少记录摩擦"上做了哪些尝试？哪些成功了？如果AI能自动识别你完成了某个习惯（比如通过位置、时间、手机使用模式），用户体验会怎样？' },
    ],
    readingTime: 10,
  },
  {
    id: 'p9',
    title: '全职妈妈的AI育儿日记',
    category: '生活',
    tags: ['育儿', '生活记录', '效率'],
    authorId: 'u9',
    question: '带娃已经够累了，还有时间用AI吗？',
    aiInsight:
      'AI不是给你更多事做，而是帮你把"带娃的碎片时间"变成"有价值的输出"。比如：喂奶时让AI帮你整理昨天的育儿笔记，孩子午睡时让AI帮你写朋友圈文案。',
    userTakeaway:
      '我现在每天花15分钟和AI对话，记录孩子的有趣瞬间。AI帮我整理成"成长日记"，还给了我很多育儿灵感。这比刷手机有意义多了。',
    likes: 345,
    comments: 87,
    collections: 198,
    shares: 67,
    date: '2026-07-22',
    imageUrl: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    chatHistory: [
      { role: 'user', content: '宝宝今天第一次叫妈妈，但我当时在忙着做饭，没来得及记录' },
      { role: 'ai', content: '没关系，重要的不是记录时刻，而是记录感受。你现在想起这个时刻，第一感觉是什么？骄傲？感动？还是有点遗憾没在场？' },
      { role: 'user', content: '有点遗憾，但也很开心。他叫的时候我差点把锅铲掉了' },
      { role: 'ai', content: '"差点把锅铲掉了"这个细节太生动了！这就是最好的记录。真实的育儿不是完美的瞬间，而是这些手忙脚乱的感动。要不要把这个场景写成一段小故事？' },
    ],
    readingTime: 6,
  },
  {
    id: 'p10',
    title: '投资人视角：AI创业项目的三个致命误区',
    category: '商业',
    tags: ['投资', '创业', '商业模式'],
    authorId: 'u10',
    question: '为什么90%的AI创业项目活不过18个月？',
    aiInsight:
      'AI创业的三个致命误区：1) 把"AI能力"当"产品价值"——用户不为技术买单，为解决方案买单。2) 忽视"AI成本"——大模型调用成本会吃掉你的毛利。3) 高估"技术壁垒"——开源模型让技术优势只能保持6个月。',
    userTakeaway:
      '现在我评估AI项目时会问三个问题：1) 如果没有AI，这个产品还有价值吗？2) 用户愿意为AI带来的增量价值付多少钱？3) 当大厂免费提供同样的AI能力时，你的护城河是什么？',
    likes: 456,
    comments: 89,
    collections: 234,
    shares: 78,
    date: '2026-07-21',
    imageUrl: 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
    chatHistory: [
      { role: 'user', content: '有个AI写作项目找我投资，DAU增长很快，但变现很差' },
      { role: 'ai', content: 'DAU增长快但变现差，通常意味着用户在"白嫖"免费额度。问创始人三个问题：1) 用户从免费转付费的比例是多少？2) 付费用户每月调用多少次API？3) 每次调用的成本是多少？' },
      { role: 'user', content: '转化率只有2%，每次调用成本约0.5元' },
      { role: 'ai', content: '2%转化率+0.5元/次调用=不可持续的商业模式。建议关注：付费用户的使用场景是什么？能不能把"AI写作"包装成"AI写作+发布"一体化服务，提高付费意愿？技术不是壁垒，工作流才是。' },
    ],
    readingTime: 9,
  },
  {
    id: 'p11',
    title: 'AI作曲实验：当算法遇到灵感',
    category: '科技',
    tags: ['音乐', '创作', '实验'],
    authorId: 'u11',
    question: 'AI能写出好音乐吗？还是只能写出"正确"的音乐？',
    aiInsight:
      'AI能写出和声正确、旋律流畅的音乐，但"好音乐"往往在于那些"不正确"的瞬间——一个意外的转调、一段刻意的留白、一个不完美的音色。你的价值在于知道什么时候打破规则。',
    userTakeaway:
      '我现在用AI生成基础旋律，然后刻意加入"不完美"——比如让某段旋律突然停顿，或者加入环境噪音。这些"错误"反而让音乐有了灵魂。',
    likes: 234,
    comments: 45,
    collections: 89,
    shares: 34,
    date: '2026-07-20',
    imageUrl: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    chatHistory: [
      { role: 'user', content: '我想写一首关于城市夜晚的歌，但不知道用什么和弦进行' },
      { role: 'ai', content: '城市夜晚的感觉是什么？是霓虹灯的闪烁，还是深夜街道的空旷？不同的感觉对应不同的和弦色彩。' },
      { role: 'user', content: '是那种"热闹中的孤独"，街上人很多但感觉和自己无关' },
      { role: 'ai', content: '试试大七和弦加九音——它既有都市的明亮感，又有一丝疏离。副歌部分可以突然转到小调，制造"热闹突然变空旷"的反差。AI可以帮你生成基础进行，但那个"突然转调"的决定必须来自你。' },
    ],
    readingTime: 7,
  },
  {
    id: 'p12',
    title: '架构师的AI思考：系统设计中的"AI思维"',
    category: '科技',
    tags: ['架构', '系统设计', '思维模型'],
    authorId: 'u12',
    question: 'AI时代，系统架构师需要什么样的新思维？',
    aiInsight:
      '传统架构思维是"确定性"的——输入A，输出B。AI时代的架构思维是"概率性"的——输入A，可能输出B、C、D，每个都有一定概率。你需要设计的不是流程，而是容错。',
    userTakeaway:
      '现在我在设计系统时会问：如果AI的输出是错的，系统会怎样？如果AI延迟3秒，用户体验会怎样？如果AI成本突然翻倍，商业模式还成立吗？',
    likes: 389,
    comments: 67,
    collections: 178,
    shares: 56,
    date: '2026-07-19',
    imageUrl: 'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
    chatHistory: [
      { role: 'user', content: '我在设计一个AI客服系统，但担心AI给出错误答案' },
      { role: 'ai', content: '错误答案的风险不在于"错误"本身，而在于"错误的代价"。问自己：如果AI给错答案，最坏情况是什么？是用户多等5分钟，还是公司损失100万？' },
      { role: 'user', content: '最坏情况是给用户错误的退款金额' },
      { role: 'ai', content: '那这就是一个"高风险"场景。建议设计"AI建议+人工确认"模式：AI给出建议金额，但必须经过人工审核才能执行。低风险场景（如查询订单状态）可以让AI直接回答。按风险等级分层，而不是一刀切。' },
    ],
    readingTime: 10,
  },
  {
    id: 'p13',
    title: '自媒体人的AI内容工厂：日产10篇高质量文章的秘诀',
    category: '商业',
    tags: ['内容创作', '自媒体', '效率'],
    authorId: 'u13',
    question: 'AI能让内容创作变得更快吗？还是只会让互联网充满垃圾？',
    aiInsight:
      'AI让"生产内容"变快了，但让"生产好内容"变难了——因为竞争更激烈了。你的优势不是"写得快"，而是"想得深"。AI帮你处理80%的执行，你专注20%的洞察。',
    userTakeaway:
      '我的AI内容工作流：1) 每天花30分钟记录3个观察 2) 让AI帮我扩展成文章大纲 3) 我写核心段落 4) AI帮我润色和排版。每天2小时，产出3篇有深度的文章。',
    likes: 267,
    comments: 56,
    collections: 145,
    shares: 45,
    date: '2026-07-18',
    imageUrl: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    chatHistory: [
      { role: 'user', content: '我每天要更新3个平台，内容根本写不过来' },
      { role: 'ai', content: '先停一下。你是在"更新平台"还是在"创造价值"？这两个目标需要不同的策略。' },
      { role: 'user', content: '主要是更新平台，但我也想做有深度的内容' },
      { role: 'ai', content: '建议"1+3"策略：每周写1篇深度长文（你主导，AI辅助），然后让AI帮你改写成3个平台的不同格式——公众号长文、知乎回答、小红书图文。深度内容是你的壁垒，格式转换交给AI。' },
    ],
    readingTime: 8,
  },
  {
    id: 'p14',
    title: '用AI读《史记》，我发现了被遗忘的历史细节',
    category: '学习',
    tags: ['历史', '阅读', '古籍'],
    authorId: 'u14',
    question: 'AI能帮我们更好地理解古籍吗？还是只会给出浅显的翻译？',
    aiInsight:
      'AI的价值不是翻译古文，而是帮你建立"历史连接"——把《史记》中的决策和现代商业决策对比，把古代人物的困境和现代人的困境对照。历史的价值在于模式，不在于事实。',
    userTakeaway:
      '我现在读《史记》时会问AI：这段历史中，如果主角有现代管理学知识，他会怎么做？这种"跨时空对话"让古籍变得鲜活。',
    likes: 198,
    comments: 34,
    collections: 112,
    shares: 28,
    date: '2026-07-17',
    imageUrl: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    chatHistory: [
      { role: 'user', content: '我在读《项羽本纪》，不理解为什么项羽不肯过江东' },
      { role: 'ai', content: '项羽的选择背后是一个经典的"沉没成本"困境。他觉得无颜见江东父老，是因为他把"面子"看得比"未来"更重要。如果你是项羽，你会怎么权衡？' },
      { role: 'user', content: '我会选择回去，留得青山在' },
      { role: 'ai', content: '这正是刘邦和项羽的区别。刘邦多次失败多次东山再起，项羽一次失败就放弃。AI建议：把这段历史和现代创业者的失败故事对比——比如乔布斯被苹果开除后又回归。失败不是终点，放弃才是。' },
    ],
    readingTime: 9,
  },
  {
    id: 'p15',
    title: 'AI营销实战：从"千人一面"到"千人千面"',
    category: '商业',
    tags: ['营销', '个性化', '用户运营'],
    authorId: 'u15',
    question: 'AI真的能实现"千人千面"的个性化营销吗？',
    aiInsight:
      '真正的个性化不是"给不同人发不同文案"，而是"在正确的时间用正确的方式说正确的话"。AI的价值在于预测"用户现在需要什么"，而不是"用户过去买了什么"。',
    userTakeaway:
      '我们用AI做了"场景化推送"：根据用户当前情境（时间、地点、天气、行为）推送不同内容。转化率比传统A/B测试高了3倍。',
    likes: 312,
    comments: 56,
    collections: 167,
    shares: 45,
    date: '2026-07-16',
    imageUrl: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    chatHistory: [
      { role: 'user', content: '我们的推送打开率越来越低，用户好像对什么都无感了' },
      { role: 'ai', content: '推送打开率低，通常不是内容问题，而是时机问题。你在用户不想看的时候推了他不想看的东西。' },
      { role: 'user', content: '我们一般是早上10点统一推送' },
      { role: 'ai', content: '统一推送=千人一面。试试"场景化推送"：通勤时间推短内容，午休推购物，晚上推深度阅读。让AI根据用户历史行为预测最佳推送时间和内容类型。' },
    ],
    readingTime: 8,
  },
  {
    id: 'p16',
    title: 'AI绘画的边界：我在创作还是在执行？',
    category: '科技',
    tags: ['AI绘画', '创作', '思考'],
    authorId: 'u16',
    question: '用AI画画，我是创作者还是操作员？',
    aiInsight:
      '创作和执行的界限在于"意图"。如果你知道要什么，AI是工具；如果你不知道要什么，AI是玩具。好的AI艺术作品来自于清晰的意图+意外的发现。',
    userTakeaway:
      '我现在画AI画之前，会先写一段"创作意图"——我想表达什么情感？想让观众有什么感受？然后让AI帮我探索视觉可能性。最后选择最符合意图的那个，而不是"最好看"的那个。',
    likes: 256,
    comments: 48,
    collections: 123,
    shares: 37,
    date: '2026-07-15',
    imageUrl: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    chatHistory: [
      { role: 'user', content: '我用AI画了很多好看的图，但总觉得少了什么' },
      { role: 'ai', content: '少了"你"。好看的图很多，但有故事的图很少。你想通过这幅画说什么？' },
      { role: 'user', content: '我想表达"城市里的孤独感"' },
      { role: 'ai', content: '那不要画"一个孤独的人"，太直白了。试试画"一个热闹的咖啡馆，但所有镜子都反射出空椅子"。孤独不在于人少，在于连接断裂。让AI帮你探索这个意象。' },
    ],
    readingTime: 7,
  },
  {
    id: 'p17',
    title: 'AI帮我准备面试：从"背答案"到"理解问题"',
    category: '学习',
    tags: ['面试', '求职', '思维训练'],
    authorId: 'u7',
    question: '面试前用AI准备，是作弊还是聪明？',
    aiInsight:
      '面试不是考试，是对话。AI的价值不是帮你背答案，而是帮你理解"面试官为什么问这个问题"。每个问题背后都有担忧——理解担忧，比准备答案更重要。',
    userTakeaway:
      '我让AI扮演面试官，不断追问"为什么"。三轮之后，我发现自己真正理解了这个岗位需要什么，而不是背诵了一堆STAR案例。',
    likes: 445,
    comments: 89,
    collections: 234,
    shares: 78,
    date: '2026-07-14',
    imageUrl: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    chatHistory: [
      { role: 'user', content: '明天面试产品经理，怎么准备？' },
      { role: 'ai', content: '先别准备答案。先准备问题：如果你是面试官，你最担心招到什么样的人？' },
      { role: 'user', content: '担心招到只会画原型不会思考的人？' },
      { role: 'ai', content: '对。那面试官的每个问题都是在验证"你会不会思考"。当被问"你做过最成功的产品是什么"，不要说功能，说决策——你做了什么选择，为什么放弃其他选项。这比背案例有力100倍。' },
    ],
    readingTime: 6,
  },
  {
    id: 'p18',
    title: 'AI时代的亲子关系：当孩子比我更会用AI',
    category: '生活',
    tags: ['亲子', '教育', '代际'],
    authorId: 'u9',
    question: '孩子比我更会用AI，我该怎么引导他？',
    aiInsight:
      '不要试图比孩子更会用AI，而是帮他们建立"AI伦理"——什么该问AI，什么不该问；什么是AI擅长的，什么是人类独特的。你的价值不是技术，是判断力。',
    userTakeaway:
      '我和孩子约定：AI可以帮你做作业，但你必须告诉AI你的想法，而不是让AI替你想。AI是助手，不是代笔。',
    likes: 378,
    comments: 67,
    collections: 189,
    shares: 56,
    date: '2026-07-13',
    imageUrl: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    chatHistory: [
      { role: 'user', content: '我儿子用AI写完了所有作业，老师发现了' },
      { role: 'ai', content: '先别急着惩罚。问问他：你觉得AI写的和你写的，有什么区别？如果AI写得更好，那你学习的意义是什么？' },
      { role: 'user', content: '他说"AI写得快，但我看不懂"' },
      { role: 'ai', content: '这就是突破口。让他明白：AI的价值是"帮你理解"，不是"替你完成"。下次作业，让他先自己写，然后让AI帮他改进。对比两个版本，他会发现思考的价值。' },
    ],
    readingTime: 7,
  },
  {
    id: 'p19',
    title: 'AI辅助投资研究：我如何在一周内分析100家公司',
    category: '商业',
    tags: ['投资', '研究', '效率'],
    authorId: 'u10',
    question: 'AI能帮投资人做研究吗？还是只会给出"看起来专业"的废话？',
    aiInsight:
      'AI在投资研究中的价值不是"分析"，而是"筛选"。让AI快速扫描100家公司的公开信息，找出值得深入研究的10家。你的时间应该花在那10家的深度研究上。',
    userTakeaway:
      '我用AI做"初筛"：让AI分析财报、新闻、行业报告，给出每家公司的3个亮点和3个风险。然后我选择最有潜力的10家做深度研究。效率提升了5倍。',
    likes: 289,
    comments: 45,
    collections: 156,
    shares: 34,
    date: '2026-07-12',
    imageUrl: 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
    chatHistory: [
      { role: 'user', content: '我要研究新能源赛道，有100多家公司要看' },
      { role: 'ai', content: '100家太多。先让AI帮你做"赛道地图"：按细分领域（电池、光伏、风电、储能）分类，每个领域找出头部3家。然后看这12家公司的核心指标。' },
      { role: 'user', content: '哪些核心指标最重要？' },
      { role: 'ai', content: '新能源赛道看三个：1) 技术路线是否清晰（研发投入占比）2) 成本控制能力（毛利率趋势）3) 订单能见度（合同负债变化）。让AI从财报中提取这三个指标，生成对比表。' },
    ],
    readingTime: 11,
  },
  {
    id: 'p20',
    title: 'AI帮我走出了失恋：不是治愈，是理解',
    category: '人生',
    tags: ['情感', '成长', '自我认知'],
    authorId: 'u6',
    question: '失恋后和AI聊天，是逃避还是疗愈？',
    aiInsight:
      'AI不能治愈失恋，但可以帮你"理解"失恋。当你把痛苦说出来，AI帮你识别模式——你是不是总是在关系中失去自我？是不是把安全感建立在别人身上？理解模式，才能打破模式。',
    userTakeaway:
      'AI帮我发现：我每次失恋都会说"我不够好"。AI问我：如果你的朋友失恋了，你会对他说"你不够好"吗？这个视角转换让我开始对自己更温柔。',
    likes: 567,
    comments: 123,
    collections: 289,
    shares: 89,
    date: '2026-07-11',
    imageUrl: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    chatHistory: [
      { role: 'user', content: '我分手了，觉得自己不够好' },
      { role: 'ai', content: '我听到你说"不够好"。我想问你：在关系中，你是在"变得更好"，还是在"证明自己不差"？' },
      { role: 'user', content: '好像一直在证明自己...' },
      { role: 'ai', content: '这就是关键。当你把关系当成"证明"，你就已经在输了一一因为证明没有终点。健康的关系不是"我足够好所以值得被爱"，而是"我接受自己的不完美，也接受你看到我的不完美"。' },
    ],
    readingTime: 10,
  },
  {
    id: 'p21',
    title: 'AI辅助编程的哲学：代码是写给人看的',
    category: '科技',
    tags: ['编程', '代码质量', '思维'],
    authorId: 'u8',
    question: 'AI能写代码了，程序员的价值在哪里？',
    aiInsight:
      '代码是写给人看的，顺便让机器执行。AI能写出"能运行"的代码，但写不出"能理解"的代码。你的价值在于知道"为什么这样写"，而不只是"怎么写"。',
    userTakeaway:
      '现在AI帮我写代码时，我会让它先解释"为什么这样设计"。如果它说不清楚，我就知道这个方案有问题。AI帮我写代码，但帮我理解代码。',
    likes: 412,
    comments: 78,
    collections: 198,
    shares: 56,
    date: '2026-07-10',
    imageUrl: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    chatHistory: [
      { role: 'user', content: 'AI帮我写了一个函数，但我觉得不够优雅' },
      { role: 'ai', content: '"优雅"不是风格问题，是理解问题。问自己：三个月后，另一个程序员能看懂这段代码吗？如果不能，它就不优雅。' },
      { role: 'user', content: '确实有点复杂，但功能是对的' },
      { role: 'ai', content: '功能对只是60分。好代码要回答三个问题：1) 为什么需要这个函数？2) 为什么这样实现而不是其他方式？3) 边界情况是什么？让AI帮你写注释，但答案必须来自你。' },
    ],
    readingTime: 8,
  },
  {
    id: 'p22',
    title: '用AI做年度复盘：发现我忽略的成长信号',
    category: '人生',
    tags: ['复盘', '成长', '自我认知'],
    authorId: 'u2',
    question: '年度复盘怎么写才不流于形式？',
    aiInsight:
      '好的复盘不是"总结成就"，而是"发现模式"。让AI帮你分析这一年的对话、笔记、决策，找出那些你没注意到的成长信号——你以为的"失败"可能是转折点，你以为的"偶然"可能是必然。',
    userTakeaway:
      'AI帮我发现：我今年所有"成功"的项目都有一个共同点——我在开始前问过自己"如果失败了，我能接受吗"。这个简单的自检帮我避开了很多冲动决策。',
    likes: 345,
    comments: 56,
    collections: 167,
    shares: 45,
    date: '2026-07-09',
    imageUrl: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    chatHistory: [
      { role: 'user', content: '我想做年度复盘，但不知道从哪里开始' },
      { role: 'ai', content: '不要从"成就"开始，从"意外"开始。今年有什么事情的结果出乎你的意料？' },
      { role: 'user', content: '有个项目本来不抱期望，结果意外成功了' },
      { role: 'ai', content: '为什么"不抱期望"？是因为你觉得能力不够，还是资源不够？如果是能力不够，那说明你的能力比你以为的更强。这种"意外的成功"往往藏着你的真实优势。' },
    ],
    readingTime: 9,
  },
];

// ========== Daily Insights ==========
export const dailyInsights: DailyInsight[] = [
  {
    postId: 'p2',
    category: '人生',
    reason: '探讨AI时代人类创作者的核心价值，引发深度思考',
  },
  {
    postId: 'p6',
    category: '生活',
    reason: 'AI与心理健康的创新结合，实用且有温度',
  },
  {
    postId: 'p20',
    category: '人生',
    reason: '真实的情感故事，展示AI在自我认知中的独特价值',
  },
  {
    postId: 'p8',
    category: '科技',
    reason: '独立开发者的实战经验，干货满满',
  },
  {
    postId: 'p7',
    category: '学习',
    reason: '教育领域的AI应用思考，引发对教育本质的反思',
  },
];

// ========== Trending Tags ==========
export const trendingTags: TrendingTag[] = [
  { name: 'AI协作', count: 1234 },
  { name: '产品管理', count: 987 },
  { name: '创作', count: 876 },
  { name: '自我认知', count: 765 },
  { name: '效率', count: 654 },
  { name: '创业', count: 543 },
  { name: '设计', count: 432 },
  { name: '写作', count: 398 },
  { name: '数据科学', count: 345 },
  { name: '教育', count: 321 },
  { name: '情感', count: 289 },
  { name: '独立开发', count: 267 },
  { name: '营销', count: 234 },
  { name: '编程', count: 212 },
  { name: '复盘', count: 198 },
];

// ========== AI Cases ==========
export const aiCases: AICase[] = [
  {
    id: 'c1',
    title: '用AI做竞品分析，3小时完成一周的工作',
    category: '工作',
    description: '通过AI辅助，快速完成5个竞品的深度分析',
    steps: [
      '让AI帮我定义竞品分析的框架：产品定位、核心功能、用户体验、商业模式',
      '用AI爬取竞品的公开信息（官网、应用商店评论、新闻报道）',
      '让AI总结每个竞品的3个优势和3个劣势',
      '用AI对比分析，找出市场空白点',
      '我负责验证和补充关键洞察，形成最终报告',
    ],
    result: '原本需要一周的竞品分析，3小时完成。更重要的是，AI帮我发现了一个我忽略的用户需求——竞品都没有做好"新手引导"。',
    authorId: 'u1',
    date: '2026-07-28',
    likes: 234,
  },
  {
    id: 'c2',
    title: 'AI帮我写完了第一本小说的初稿',
    category: '创作',
    description: '用AI协作完成10万字小说初稿的全过程',
    steps: [
      '先和AI讨论故事核心：独居生活、自我对话、微小瞬间',
      '让AI帮我生成人物小传和故事大纲',
      '每天写2000字：我先写核心段落，AI帮我扩展和润色',
      '每周和AI做一次"故事复盘"，检查逻辑和节奏',
      '最后我自己做终稿，保留AI的流畅，加入我的温度',
    ],
    result: '两个月完成10万字初稿。AI让我从"写作者"变成了"导演"——我负责情感和方向，AI负责执行。效率提升5倍，但核心表达依然是我的。',
    authorId: 'u2',
    date: '2026-07-25',
    likes: 456,
  },
  {
    id: 'c3',
    title: 'AI辅助决策：避免了一次错误的转型',
    category: '创业',
    description: '用AI挑战假设，发现了一个隐藏的商业风险',
    steps: [
      '把转型计划完整告诉AI，让它找出隐藏的假设',
      'AI问：你的假设是"ToC市场更大"，证据是什么？',
      '让AI分析现有ToB客户的流失原因',
      '发现：ToB客户流失是因为产品不够好，不是市场太小',
      '决定先优化ToB产品，而不是盲目转型ToC',
    ],
    result: 'AI帮我避免了一次昂贵的错误。如果盲目转型，可能失去现有的稳定收入，而ToC市场的不确定性更高。现在ToB业务增长了30%。',
    authorId: 'u3',
    date: '2026-07-22',
    likes: 345,
  },
  {
    id: 'c4',
    title: 'AI帮我优化了数据报告，老板终于看懂了',
    category: '工作',
    description: '把复杂的数据分析转化为清晰的决策建议',
    steps: [
      '把原始数据和分析结果告诉AI',
      '让AI用"老板语言"重写：先说结论，再说证据',
      '让AI帮我设计可视化方案：什么数据用什么图表',
      '我负责验证数据的准确性，AI负责表达的清晰度',
      '最后加上一页"行动建议"，把分析转化为决策',
    ],
    result: '老板第一次看懂了我的数据报告，还在全公司表扬了"清晰的汇报"。从此我成了部门的"数据翻译官"。',
    authorId: 'u4',
    date: '2026-07-20',
    likes: 189,
  },
  {
    id: 'c5',
    title: 'AI帮我30分钟生成10版设计方案',
    category: '工作',
    description: '用AI快速探索设计方向，提高客户沟通效率',
    steps: [
      '先和客户确认：要探索不同风格，不是同一风格的变体',
      '让AI生成3个情绪板，代表3个不同方向',
      '客户选择一个方向后，让AI生成5个变体',
      '我负责细节打磨和交互设计',
      '最终方案客户一次通过',
    ],
    result: '以前需要3天的概念设计，现在半天完成。客户满意度更高，因为他们看到了更多可能性。',
    authorId: 'u5',
    date: '2026-07-18',
    likes: 267,
  },
  {
    id: 'c6',
    title: 'AI情绪追踪：帮助来访者发现情绪模式',
    category: '情感',
    description: '在咨询间隔期用AI记录情绪，提高咨询效率',
    steps: [
      '来访者在两次咨询之间和AI对话，记录情绪',
      'AI不做分析，只记录和归类情绪（焦虑、平静、开心等）',
      '每周生成情绪变化图',
      '下次咨询时，我们一起探索情绪模式',
      '发现：来访者的焦虑总是在周日晚上达到高峰',
    ],
    result: '发现了"周日焦虑"模式——因为第二天要上班。我们针对这个做了干预，效果比泛泛而谈好很多。',
    authorId: 'u6',
    date: '2026-07-15',
    likes: 312,
  },
  {
    id: 'c7',
    title: 'AI帮孩子写作文：从"不会写"到"有话说"',
    category: '学习',
    description: '用AI引导孩子表达，而不是替他写',
    steps: [
      '让孩子先口述：今天最有趣的事是什么？',
      '让AI帮他把口述内容扩展成段落',
      '让孩子选择：AI的哪个版本最像他说的话？',
      '一起修改，保留孩子的语言风格',
      '最后让孩子朗读，检查是否"像他"',
    ],
    result: '孩子从"不知道写什么"变成了"有很多话想说"。他的作文保留了童真，但更有结构。老师说他"找到了自己的声音"。',
    authorId: 'u7',
    date: '2026-07-12',
    likes: 423,
  },
  {
    id: 'c8',
    title: '独立开发者的AI工作流：一个人做产品',
    category: '创业',
    description: '用AI覆盖产品、开发、运营全流程',
    steps: [
      '用AI做市场调研：分析竞品、用户需求、市场趋势',
      '用AI生成原型代码：从设计到前端，2小时完成',
      '用AI写营销文案：落地页、社交媒体、邮件',
      '我负责核心业务逻辑和用户沟通',
      '每周用AI做一次用户反馈分析',
    ],
    result: '一个人完成了原本需要3人团队的工作。产品上线3个月，有了1000个付费用户。AI让我专注于最有价值的事。',
    authorId: 'u8',
    date: '2026-07-10',
    likes: 567,
  },
  {
    id: 'c9',
    title: 'AI育儿日记：记录孩子的成长',
    category: '生活',
    description: '用AI整理育儿碎片，形成珍贵的成长记录',
    steps: [
      '每天花5分钟和AI对话，记录孩子的有趣瞬间',
      'AI帮我整理成"成长日记"，按主题分类',
      '每月让AI生成一份"成长报告"',
      '把特别珍贵的瞬间让AI帮我写成小故事',
      '年底整理成一本"成长相册"',
    ],
    result: '不再错过孩子的任何成长瞬间。AI帮我把碎片化的记录变成了完整的故事，这是最珍贵的家庭记忆。',
    authorId: 'u9',
    date: '2026-07-08',
    likes: 289,
  },
  {
    id: 'c10',
    title: 'AI辅助投资研究：一周分析100家公司',
    category: '工作',
    description: '用AI做初筛，提高投资研究效率',
    steps: [
      '让AI做"赛道地图"：按细分领域分类',
      '让AI从财报中提取核心指标：研发投入、毛利率、合同负债',
      'AI生成对比表，找出最值得研究的10家',
      '我负责深度研究：管理层、竞争壁垒、长期趋势',
      '最后形成投资建议报告',
    ],
    result: '研究效率提升5倍。更重要的是，AI帮我避免了"确认偏误"——它会主动提出反面证据。',
    authorId: 'u10',
    date: '2026-07-05',
    likes: 234,
  },
  {
    id: 'c11',
    title: 'AI作曲：从灵感到作品的完整流程',
    category: '创作',
    description: '用AI辅助音乐创作，保留人性的不完美',
    steps: [
      '先确定情感基调：这首歌要表达什么？',
      '让AI生成基础和弦进行',
      '我在此基础上加入"不完美"：意外的转调、刻意的留白',
      '让AI生成旋律，我选择最打动我的那段',
      '最后自己写歌词，因为情感必须是真的',
    ],
    result: '完成了一首关于"城市夜晚"的歌。AI提供了技术基础，但那些"不完美"的瞬间才是灵魂。',
    authorId: 'u11',
    date: '2026-07-03',
    likes: 198,
  },
  {
    id: 'c12',
    title: 'AI辅助系统设计：降低80%的线上故障',
    category: '工作',
    description: '用AI做架构评审，发现潜在风险',
    steps: [
      '把系统架构图和流程告诉AI',
      '让AI做"故障演练"：如果某个环节挂了，会怎样？',
      'AI提出3个单点故障风险',
      '我设计容错方案：降级、重试、熔断',
      '上线后故障率降低了80%',
    ],
    result: 'AI帮我发现了3个严重的单点故障。如果没有提前发现，任何一个都可能导致大规模服务中断。',
    authorId: 'u12',
    date: '2026-07-01',
    likes: 345,
  },
  {
    id: 'c13',
    title: 'AI内容工作流：日产3篇深度文章',
    category: '创业',
    description: '用AI建立可持续的内容生产系统',
    steps: [
      '每天30分钟记录3个观察',
      '让AI帮我扩展成文章大纲',
      '我写核心段落（洞察和故事）',
      'AI帮我润色、排版、生成配图',
      '分发到3个平台，格式自适应',
    ],
    result: '每天2小时，产出3篇有深度的文章。粉丝增长了3倍，但最重要的是保持了"我的声音"。',
    authorId: 'u13',
    date: '2026-06-28',
    likes: 267,
  },
  {
    id: 'c14',
    title: 'AI读古籍：发现历史的现代价值',
    category: '学习',
    description: '用AI建立古籍和现代的连接',
    steps: [
      '选择《史记》中的一个决策场景',
      '让AI分析：这个决策背后的逻辑是什么？',
      '让AI对比：现代商业中有没有类似的决策？',
      '我写"跨时空对话"：如果主角有现代知识，会怎么做？',
      '整理成系列文章',
    ],
    result: '发现历史惊人地相似。项羽的失败和很多创业者的失败模式一模一样。这个系列成了最受欢迎的专栏。',
    authorId: 'u14',
    date: '2026-06-25',
    likes: 198,
  },
  {
    id: 'c15',
    title: 'AI场景化推送：转化率提升3倍',
    category: '工作',
    description: '用AI实现真正的个性化营销',
    steps: [
      '让AI分析用户行为数据：什么时间、什么场景、什么需求',
      '建立"场景模型"：通勤、午休、晚上、周末',
      '为每个场景设计不同的内容和推送时间',
      'A/B测试：传统统一推送 vs AI场景化推送',
      '场景化推送转化率高3倍，打开率高2倍',
    ],
    result: '从"千人一面"到"千人千面"。用户反馈"推送很懂我"，退订率降低了50%。',
    authorId: 'u15',
    date: '2026-06-22',
    likes: 312,
  },
  {
    id: 'c16',
    title: 'AI绘画：从"好看"到"有灵魂"',
    category: '创作',
    description: '用AI创作有意图的艺术作品',
    steps: [
      '先写"创作意图"：我想表达什么情感？',
      '让AI生成10个视觉方案',
      '选择最符合意图的，不是"最好看"的',
      '手动调整细节，加入"不完美"',
      '写作品说明，让观众理解背后的故事',
    ],
    result: '作品从"好看但空洞"变成了"有故事有温度"。观众说"能感受到情感"，这是对我最大的肯定。',
    authorId: 'u16',
    date: '2026-06-20',
    likes: 234,
  },
];

// ========== Creators ==========
export const creators: Creator[] = [
  {
    id: 'u1',
    name: '林深',
    avatar: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    bio: '产品经理，探索AI与产品设计的交汇点',
    level: 'AI创造者',
    followers: 12500,
    stories: 42,
    specialty: 'AI产品协作',
  },
  {
    id: 'u2',
    name: '苏晴',
    avatar: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    bio: '自由撰稿人，用AI拓展写作边界',
    level: 'AI创造者',
    followers: 23400,
    stories: 67,
    specialty: 'AI辅助写作',
  },
  {
    id: 'u3',
    name: '陈默',
    avatar: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    bio: '连续创业者，AI驱动的商业创新者',
    level: 'AI创造者',
    followers: 18900,
    stories: 38,
    specialty: 'AI商业决策',
  },
  {
    id: 'u8',
    name: '陆远',
    avatar: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    bio: '独立开发者，AI工具链深度用户',
    level: 'AI创造者',
    followers: 31200,
    stories: 51,
    specialty: 'AI全栈开发',
  },
  {
    id: 'u12',
    name: '方寸',
    avatar: 'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
    bio: '架构师，在代码与AI之间寻找平衡',
    level: 'AI创造者',
    followers: 15600,
    stories: 46,
    specialty: 'AI系统架构',
  },
  {
    id: 'u6',
    name: '沈星河',
    avatar: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    bio: '心理咨询师，探索AI在情感领域的应用',
    level: 'AI实践者',
    followers: 9800,
    stories: 24,
    specialty: 'AI情感辅助',
  },
  {
    id: 'u10',
    name: '江流',
    avatar: 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
    bio: '投资人，AI赛道的长期观察者',
    level: 'AI实践者',
    followers: 14300,
    stories: 32,
    specialty: 'AI投资分析',
  },
  {
    id: 'u5',
    name: '周行',
    avatar: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    bio: '设计师，AI协作设计的先行者',
    level: 'AI实践者',
    followers: 11200,
    stories: 35,
    specialty: 'AI设计协作',
  },
  {
    id: 'u15',
    name: '安然',
    avatar: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    bio: '运营总监，AI赋能营销的探索者',
    level: 'AI实践者',
    followers: 8700,
    stories: 33,
    specialty: 'AI营销自动化',
  },
  {
    id: 'u13',
    name: '白夜',
    avatar: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    bio: '自媒体创作者，AI内容工作流实践者',
    level: 'AI实践者',
    followers: 10500,
    stories: 28,
    specialty: 'AI内容生产',
  },
  {
    id: 'u7',
    name: '顾北',
    avatar: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    bio: '教师，用AI重新定义学习方式',
    level: 'AI探索者',
    followers: 7600,
    stories: 18,
    specialty: 'AI教育创新',
  },
  {
    id: 'u9',
    name: '苏小暖',
    avatar: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    bio: '全职妈妈，用AI记录生活的美好瞬间',
    level: 'AI探索者',
    followers: 6800,
    stories: 15,
    specialty: 'AI生活记录',
  },
];
