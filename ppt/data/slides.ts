export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  type: 'title' | 'content' | 'comparison' | 'table' | 'cards' | 'list';
  content?: string;
  items?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  comparisons?: {
    left: { title: string; items: string[] };
    right: { title: string; items: string[] };
  };
  cards?: {
    icon: string;
    title: string;
    description: string;
  }[];
}

export const slides: SlideData[] = [
  {
    id: 0,
    title: 'OpenClaw 部署与使用',
    subtitle: '10分钟快速上手指南',
    type: 'title',
    content: '打造你的 24小时在线数字助理',
  },
  {
    id: 1,
    title: '部署方案选择',
    subtitle: '本地 vs 云端 | IM 平台',
    type: 'list',
    items: [
      '本地部署：深度融入工作流，数据本地存储可控',
      '云端部署：24小时在线，适合团队协作与持续服务',
      '推荐组合：主力机本地 + VPS云端备份',
      'IM 选择原则：日常用什么 IM，就选什么（方便第一）',
    ],
  },
  {
    id: 2,
    title: '本地 vs 云端部署',
    type: 'comparison',
    comparisons: {
      left: {
        title: '本地部署',
        items: [
          '随机器开关机',
          '数据本地存储，完全可控',
          '深度融入日常工作流',
          '适合个人主力机',
        ],
      },
      right: {
        title: '云端/VPS部署',
        items: [
          '24小时在线',
          '依赖服务商，需选择可信平台',
          '隔离沙盒，适合敏感操作',
          '适合团队协作',
        ],
      },
    },
  },
  {
    id: 3,
    title: 'IM 平台选择',
    type: 'table',
    table: {
      headers: ['平台', '国内环境', '国外环境', '开放程度', '接入便捷'],
      rows: [
        ['飞书', '⭐⭐⭐ 首选', '⭐⭐ 可用', '极高', '极便捷'],
        ['Discord', '⭐⭐ 可用', '⭐⭐⭐ 首选', '高', '便捷'],
        ['Telegram', '⭐⭐ 可用', '⭐⭐⭐ 首选', '极高', '极便捷'],
        ['Slack', '⭐⭐ 可用', '⭐⭐⭐ 首选', '高', '便捷'],
      ],
    },
  },
  {
    id: 4,
    title: 'IM 平台选择建议',
    type: 'content',
    content: '飞书在国内企业场景的开放程度与体验更领先；国外可优先 Discord / Telegram。',
    items: [
      '推荐原则：方便第一，沿用你团队已在用的 IM',
      '飞书：国内首选，API 完善、接入便捷',
      'Discord/Telegram：国外常用，开放性高',
      'Slack：企业协作成熟，接入便捷',
    ],
  },
  {
    id: 5,
    title: '日常使用姿势',
    subtitle: '虾的正确打开方式',
    type: 'list',
    items: [
      '稳定性问题：虾会养死自己 → 用 Codex/Claude Code 救场',
      '写代码：驱动 Codex，不自己动手',
      '项目经理：虾的杀手级场景',
      '个人助理：习惯养成与日常陪伴',
      '虾自己的网站：数字分身',
    ],
  },
  {
    id: 6,
    title: '稳定性问题：虾会养死自己',
    type: 'content',
    content: 'OpenClaw 自己修改配置把自己改崩，无法启动，俗称「虾被养死了」',
    items: [
      '不要自己写代码改配置',
      '用 Codex / Claude Code 来救场——它们是专业码农',
      '定期备份配置，出问题直接回滚',
      '核心原则：虾是助理，不是工程师',
    ],
  },
  {
    id: 7,
    title: '写代码：驱动 Codex，不自己动手',
    type: 'comparison',
    comparisons: {
      left: {
        title: '❌ 反模式',
        items: [
          '用户：帮我写个脚本',
          '虾：我来写...',
          '（挣扎中，可能写错）',
          '质量不稳定',
        ],
      },
      right: {
        title: '✅ 正模式',
        items: [
          '用户：帮我写个脚本',
          '虾：驱动 Codex 写',
          '（专业选手输出）',
          '高质量、不出错',
        ],
      },
    },
  },
  {
    id: 8,
    title: '项目经理：虾的杀手级场景',
    type: 'cards',
    cards: [
      {
        icon: 'clock',
        title: '定时任务',
        description: 'Heartbeat + Cron，持续跟进不掉线',
      },
      {
        icon: 'message',
        title: 'IM 对接',
        description: '直接在群里@人，收反馈',
      },
      {
        icon: 'database',
        title: '状态记录',
        description: '持续追踪，自动汇总进度',
      },
      {
        icon: 'smile',
        title: '不嫌烦',
        description: '可以每天问，不会不好意思',
      },
    ],
  },
  {
    id: 9,
    title: '项目经理典型工作流',
    type: 'list',
    items: [
      '1. 把项目任务发给虾',
      '2. 虾定时在群里问进度',
      '3. 成员回复后，虾持续记录状态',
      '4. 虾定期汇总给项目经理',
    ],
  },
  {
    id: 10,
    title: '个人助理：习惯养成与日常陪伴',
    type: 'table',
    table: {
      headers: ['场景', '实现方式'],
      rows: [
        ['整点喝水提醒', 'Cron 定时触发'],
        ['每日收获回顾', '每晚7点触发，主动询问'],
        ['智能推荐', '听取收获 → 搜索新知 → 推送'],
        ['日记整理', '有价值内容 → 整理归档'],
      ],
    },
  },
  {
    id: 11,
    title: '个人助理的关键特性',
    type: 'content',
    content: '主动、持续、有记忆、会学习你的偏好，才是真正可长期协作的数字助理。',
    items: [
      '主动：不等你提醒，按计划触发任务',
      '持续：通过 Cron/Heartbeat 长期运行',
      '有记忆：持续记录并回顾你的上下文',
      '会学习：根据反馈调整提醒和推荐策略',
    ],
  },
  {
    id: 12,
    title: '虾自己的网站：数字分身',
    type: 'content',
    content: '给虾一个身份——名字、性格、人设，让它成为独立的「数字存在」',
    items: [
      '虾自己做网站（Next.js + Tailwind + Framer Motion）',
      '根据每天做的事情自动更新内容',
      '记录想法、心得、成长',
      '主题：「月光下的数字诗意」',
      '包含：星空动画、状态卡片、博客、音乐播放器',
      '意义：虾不只是工具，而是有自己空间的数字生命',
    ],
  },
  {
    id: 13,
    title: '总结',
    subtitle: '一句话定位',
    type: 'content',
    content: 'OpenClaw 是一个 24小时在线、会主动找你、能驱动专业工具、还有自己网站的——「数字助理」',
    items: [
      '不养死：专业的事交给专业的人',
      '方便第一：用什么 IM，就选什么',
      '持续在线：云端部署确保不掉线',
      '主动陪伴：不只是工具，是数字伙伴',
    ],
  },
  {
    id: 14,
    title: '适合谁',
    type: 'list',
    items: [
      '需要有人持续跟进项目的人',
      '想要养成习惯、需要提醒的人',
      '希望有个数字分身记录想法的人',
      '讨厌重复劳动、想让 AI 主动找你的人',
    ],
  },
  {
    id: 15,
    title: '谢谢',
    subtitle: 'Q & A',
    type: 'title',
    content: '欢迎交流讨论',
  },
];
