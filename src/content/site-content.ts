export type SectionCategory =
  | "新闻"
  | "股票"
  | "拼图"
  | "工具"
  | "娱乐"
  | "健康"
  | "摄影"
  | "音乐"
  | "环境"
  | "育儿"
  | "阅读";

export type SectionLink = {
  label: "Live" | "iOS" | "Soon";
  // Omit href for a placeholder entry; add the App Store URL when it ships.
  href?: string;
};

export type SectionItem = {
  id: string;
  index: string;
  title: string;
  description: string;
  category: SectionCategory;
  links: SectionLink[];
};

export const heroContent = {
  title: "Woody Yan",
  subtitle: "这里是我的个人作品入口。",
  description: ["网站、摄影、音乐和一些正在发生的东西。"],
  primaryCta: {
    label: "探索",
    href: "#work",
  },
} as const;

export const sectionItems: SectionItem[] = [
  {
    id: "button-islands",
    index: "01",
    title: "纽扣群岛",
    description: "一座由纽扣串起的小岛。",
    category: "娱乐",
    links: [{ label: "iOS", href: "https://apps.apple.com/cn/app/%E7%BA%BD%E6%89%A3%E7%BE%A4%E5%B2%9B/id6749531309" }],
  },
  {
    id: "news",
    index: "02",
    title: "Woody News",
    description: "每天的新闻，一页读完。",
    category: "新闻",
    links: [{ label: "Live", href: "https://news.woodyyan.com" }],
  },
  {
    id: "trader",
    index: "03",
    title: "卧龙AI量化交易台",
    description: "A 股与港股的量化研究与看板。",
    category: "股票",
    links: [{ label: "Live", href: "https://wolongtrader.top" }],
  },
  {
    id: "puzzle",
    index: "04",
    title: "Puzzle · 拼图故事",
    description: "把故事拆成一块块拼图。",
    category: "拼图",
    links: [{ label: "Live", href: "https://puzzle.woodyyan.com" }, { label: "iOS" }],
  },
  {
    id: "baby-naming",
    index: "05",
    title: "诗名 · Baby naming",
    description: "为新生儿找一个好名字。",
    category: "工具",
    links: [{ label: "Live", href: "https://babynaming.woodyyan.com" }],
  },
  {
    id: "linguaflow",
    index: "06",
    title: "LinguaFlow",
    description: "开源的语言学习小工具。",
    category: "工具",
    links: [{ label: "Live", href: "https://github.com/woodyyan/LinguaFlow" }],
  },
  {
    id: "bathroom-singer",
    index: "07",
    title: "Bathroom Singer",
    description: "用声音唱完一首歌。",
    category: "娱乐",
    links: [{ label: "Live", href: "https://bathroom-singer.woodyyan.com" }],
  },
  {
    id: "diet",
    index: "08",
    title: "饮食红绿灯",
    description: "一眼判断这口能不能吃。",
    category: "健康",
    links: [{ label: "Live", href: "https://diet.woodyyan.com/" }],
  },
  {
    id: "guitar-tuner",
    index: "09",
    title: "吉他调音器",
    description: "打开网页，把琴调准。",
    category: "音乐",
    links: [{ label: "Live", href: "https://guitar-tuner.woodyyan.com/" }],
  },
  {
    id: "frames",
    index: "10",
    title: "Woody's Frames - Woody的取景框",
    description: "我按下快门的那些瞬间。",
    category: "摄影",
    links: [{ label: "Live", href: "https://frames.woodyyan.com/" }],
  },
  {
    id: "in-tune",
    index: "11",
    title: "In-Tune - 音准训练",
    description: "听一听，唱得更准一点。",
    category: "音乐",
    links: [{ label: "Live", href: "https://intune.woodyyan.com/" }],
  },
  {
    id: "haze-escape",
    index: "12",
    title: "逃离雾霾",
    description: "成都雾霾与云层的实时地图。",
    category: "环境",
    links: [{ label: "Live", href: "https://haze-escape.woodyyan.com/" }],
  },
  {
    id: "baby-plan",
    index: "13",
    title: "宝贝计划",
    description: "为迎接新生命做的准备。",
    category: "育儿",
    links: [{ label: "Live", href: "https://baby.woodyyan.com/" }],
  },
  {
    id: "reverse-snake",
    index: "14",
    title: "反转贪吃蛇",
    description: "倒着玩的贪吃蛇。",
    category: "娱乐",
    links: [{ label: "Live", href: "https://snake.woodyyan.com/" }, { label: "iOS" }],
  },
  {
    id: "cat-mouse",
    index: "15",
    title: "猫抓鼠",
    description: "猫与鼠的一场追逐。",
    category: "娱乐",
    links: [{ label: "Live", href: "https://cat-mouse-game.woodyyan.com/" }],
  },
  {
    id: "wing-world",
    index: "16",
    title: "飞羽世界",
    description: "鸟类图鉴，慢慢翻阅。",
    category: "阅读",
    links: [{ label: "Live", href: "https://wing.woodyyan.com/" }],
  },
  {
    id: "new-songs",
    index: "17",
    title: "Song Drafts",
    description: "还没写完的歌。",
    category: "音乐",
    links: [{ label: "Soon" }],
  },
];
