// AI共鸣社区 - Mock Data
// AI Echo - Human+AI Co-created Insights Platform

export interface User {
  id: string;
  email?: string;
  nickname: string;
  name?: string;
  avatar: string;
  bio: string;
  level: string;
  createdAt?: string;
  posts?: any[];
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
  authorId?: string;
  author: User;
  question: string;
  aiInsight: string;
  userTakeaway: string;
  likesCount: number;
  commentsCount: number;
  collectionsCount: number;
  shares?: number;
  date?: string;
  createdAt: string;
  updatedAt?: string;
  imageUrl?: string;
  chatHistory?: ChatMessage[];
  readingTime?: number;
  _count?: {
    comments: number;
    likes: number;
    collections: number;
  };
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

// Mock Users
const mockUsers: User[] = [
  { id: '1', nickname: '小明探索者', avatar: '', bio: 'AI爱好者', level: 'AI探索者' },
  { id: '2', nickname: '科技控', avatar: '', bio: '科技博主', level: 'AI实践者' },
  { id: '3', nickname: '思考者', avatar: '', bio: '终身学习者', level: 'AI创造者' },
  { id: '4', nickname: '创新派', avatar: '', bio: '创业者', level: 'AI实践者' },
  { id: '5', nickname: '学习达人', avatar: '', bio: '学生', level: 'AI探索者' },
];

// Mock Posts
const mockPosts: Post[] = [
  {
    id: '1',
    title: 'AI时代，孩子最需要培养什么能力？',
    category: '教育',
    tags: ['AI教育', '家庭教育', '未来技能'],
    author: mockUsers[0],
    question: '作为家长，我很焦虑AI时代孩子的教育。担心现在的教育方式会让孩子落后于时代。我应该重点培养孩子的哪些能力？',
    aiInsight: 'AI时代，最核心的能力是「学会学习」而非「学习知识」。具体包括：1) 提问能力——能清晰表达问题；2) 批判性思维——能判断信息真伪；3) 创造力——能提出独特观点；4) 情商——人际交往和情感管理。这些都是AI难以替代的人类核心能力。',
    userTakeaway: '与其焦虑让孩子学编程，不如培养他提问和思考的习惯。现在每天晚餐后，我会问他「今天最有趣的问题是什么」，这比刷题更有价值。',
    likesCount: 234,
    commentsCount: 45,
    collectionsCount: 89,
    createdAt: '2026-07-30T10:00:00Z',
    chatHistory: [
      { role: 'user', content: 'AI时代，孩子的教育应该重点培养什么能力？' },
      { role: 'ai', content: '这是一个非常好的问题。从AI发展趋势来看，以下能力会越来越重要：1) 提问能力——未来不会问问题的人会被AI取代；2) 批判性思维——能独立判断信息真伪；3) 创造力——提出独特见解；4) 情商——人际交往和情感管理。' },
      { role: 'user', content: '那具体应该怎么做呢？' },
      { role: 'ai', content: '建议从日常互动入手：每天问孩子「为什么」而不是「是什么」；鼓励他质疑权威和流行观点；给他充足的无结构时间自由探索；重视情感教育而非只关注成绩。' },
    ],
  },
  {
    id: '2',
    title: '如何用AI工具提升工作效率？',
    category: '效率',
    tags: ['AI工具', '效率提升', 'ChatGPT'],
    author: mockUsers[1],
    question: '我听说很多人用ChatGPT等AI工具工作效率大幅提升，但自己用起来效果一般。有什么能真正提升工作效率的AI用法？',
    aiInsight: 'AI提升效率的关键在于「把人从重复劳动中解放出来」。具体用法：1) 邮件/文档起草——把核心要点给AI，自动生成初稿；2) 代码辅助——不是写代码，而是让AI解释代码、debug、写注释；3) 会议总结——录音后让AI提炼要点；4) 创意激发——头脑风暴时让AI提供多个角度。',
    userTakeaway: '我现在每天早上用5分钟把当天要做的事列给AI，让它帮我按重要紧急排优先级。这个小习惯让我不再漏掉重要的事，也减少了拖延。',
    likesCount: 189,
    commentsCount: 32,
    collectionsCount: 67,
    createdAt: '2026-07-29T14:30:00Z',
    chatHistory: [],
  },
  {
    id: '3',
    title: 'AI生成的内容算原创吗？',
    category: '哲学',
    tags: ['AI', '原创', '知识产权'],
    author: mockUsers[2],
    question: '我用AI辅助写文章，但总觉得自己只是整理了AI的回答，这样算原创吗？这让我有点愧疚感。',
    aiInsight: '这是一个关于「创作」本质的深刻问题。从法律和伦理角度，AI生成内容的「原创性」确实存在争议。但从价值创造角度，你的角色是「策展人」和「编辑」——选择主题、筛选内容、注入个人视角和经验，这是AI做不到的。你把AI当作思维工具还是内容来源，决定了最终作品的原创性。',
    userTakeaway: '释然了。我把AI当作「头脑风暴伙伴」，最终的思考和观点都是自己的。关键是注入自己的经历和思考，而不是简单复制AI输出。',
    likesCount: 312,
    commentsCount: 78,
    collectionsCount: 124,
    createdAt: '2026-07-28T09:15:00Z',
    chatHistory: [],
  },
  {
    id: '4',
    title: '普通人如何抓住AI这波红利？',
    category: '商业',
    tags: ['AI', '机会', '副业'],
    author: mockUsers[3],
    question: 'AI概念很火，但感觉都是大公司在玩。普通人有什么可以参与的机会吗？不想错过这波趋势。',
    aiInsight: '普通人抓住AI红利有三个方向：1) 技能层——学会使用AI工具提升现有工作竞争力；2) 应用层——用AI解决特定人群的痛点（如AI简历优化、AI陪聊等轻量服务）；3) 认知层——在信息差消失前，先行学习和输出，建立个人品牌。关键是找到自己能做的切入點，而不是追热点。',
    userTakeaway: '我决定从自己熟悉的领域入手，用AI帮别人写简历。一周做了5单，收入2000元。关键是行动，而不是等待。',
    likesCount: 456,
    commentsCount: 89,
    collectionsCount: 201,
    createdAt: '2026-07-27T16:45:00Z',
    chatHistory: [],
  },
  {
    id: '5',
    title: '和AI聊天感觉孤独正常吗？',
    category: '心理',
    tags: ['AI', '情感', '孤独'],
    author: mockUsers[4],
    question: '我发现有时候和AI聊天比和人聊天更放松，没有压力。但有时候又觉得这样是不是有问题？我甚至会想念和AI的对话。',
    aiInsight: '这很正常，不必自我批判。AI提供的「无条件的倾听」是很多人在人际交往中得不到的。但关键区分是：AI是「情感补充」还是「情感替代」。如果现实人际关系同时在进行，AI聊天是健康的；如果用AI逃避真实社交，则需要正视。建议保持边界：AI是工具，朋友是活人。',
    userTakeaway: '接受了这个感受。和AI聊天确实让人放松，但我也会主动约朋友见面。AI不能替代真实的情感连接，但可以是一个安全的练习场。',
    likesCount: 278,
    commentsCount: 56,
    collectionsCount: 98,
    createdAt: '2026-07-26T11:20:00Z',
    chatHistory: [],
  },
];

// Exports
export const users = mockUsers;
export const posts = mockPosts;

// Daily insights
export const dailyInsights: DailyInsight[] = [
  { postId: '1', category: '人生', reason: '引发深度思考' },
  { postId: '2', category: '学习', reason: '实用技巧' },
  { postId: '3', category: '科技', reason: '前沿话题' },
];

// Trending tags
export const trendingTags: TrendingTag[] = [
  { name: 'AI教育', count: 1234 },
  { name: '效率提升', count: 987 },
  { name: 'ChatGPT', count: 876 },
  { name: '副业', count: 765 },
  { name: '未来技能', count: 654 },
  { name: '人机协作', count: 543 },
  { name: 'AI创业', count: 432 },
  { name: '学习方法', count: 321 },
];

// AI Cases
interface AICase {
  id: string;
  title: string;
  description: string;
  category: string;
  steps: string[];
  result: string;
}

export const aiCases: AICase[] = [
  {
    id: '1',
    title: '用AI写周报',
    description: '每周一小时的周报工作，用AI只需10分钟完成',
    category: '工作',
    steps: ['打开AI助手', '输入本周工作要点', '让AI生成初稿', '修改调整'],
    result: '一份专业周报',
  },
  {
    id: '2',
    title: 'AI辅助学英语',
    description: '用AI扮演不同角色，练习英语口语',
    category: '学习',
    steps: ['选择场景', 'AI扮演角色对话', '实时纠正语法', '总结学习点'],
    result: '地道英语表达',
  },
  {
    id: '3',
    title: 'AI帮写商业计划书',
    description: '创业者必备，AI快速生成商业计划框架',
    category: '创业',
    steps: ['描述商业模式', 'AI生成大纲', '填充具体内容', '优化完善'],
    result: '完整商业计划书',
  },
  {
    id: '4',
    title: 'AI健康饮食规划',
    description: '根据个人情况定制健康饮食方案',
    category: '生活',
    steps: ['输入身体数据', '说明饮食目标', 'AI生成菜单', '调整口味'],
    result: '一周健康食谱',
  },
  {
    id: '5',
    title: 'AI情感咨询',
    description: '安全私密的情绪出口和理性分析',
    category: '情感',
    steps: ['倾诉烦恼', 'AI共情回应', '分析问题', '给出建议'],
    result: '情绪缓解+建议',
  },
  {
    id: '6',
    title: 'AI辅助写作',
    description: '帮助突破写作瓶颈，提升文章质量',
    category: '创作',
    steps: ['说明写作目标', 'AI提供大纲', '分段写作', 'AI润色'],
    result: '高质量文章',
  },
];