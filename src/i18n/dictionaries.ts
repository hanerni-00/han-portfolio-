import type { Locale } from "./config";

const zh = {
  meta: {
    titleSuffix: "前端 / 全栈",
    description: "把复杂的事情做成清楚、好用、经得起看的产品。",
  },
  brand: {
    name: "HAN",
    fullName: "韩",
    title: "前端 / 全栈",
    location: "中国",
    email: "han001217@163.com",
  },
  nav: {
    about: "简介",
    work: "作品",
    experience: "经历",
    collaborate: "合作",
    contact: "联系",
    login: "登录",
    register: "注册",
    aria: "页面章节",
  },
  hero: {
    tagline: "把复杂的事情做成清楚、好用、经得起看的产品。",
    summary:
      "我做个人介绍站、产品落地页和小型全栈应用。关心结构、文案和交互是不是同一件事，而不是把页面堆满功能。",
    ctaPrimary: "开始联系",
    ctaSecondary: "看作品",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/hanerni-00/han-portfolio-" },
    { label: "邮箱", href: "mailto:han001217@163.com" },
  ],
  about: {
    title: "简介",
    paragraphs: [
      "我做个人介绍站、产品落地页和小型全栈应用。关心结构、文案和交互是不是同一件事，而不是把页面堆满功能。",
      "目前主要用 TypeScript 做前后端：界面用 Next.js，接口与 MySQL 也收在同一套技术里，方便一个人把官网从设计做到上线。",
      "更习惯先把信息架构和阅读节奏定下来，再写样式。个人站、公司介绍页、带登录与简单后台的内容站，都可以从这一套结构长出来。",
    ],
    skills: [
      { group: "前端", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
      { group: "后端", items: ["Node.js", "MySQL", "REST", "JWT"] },
      { group: "产品", items: ["信息架构", "落地页", "内容结构", "上线交付"] },
    ],
  },
  work: {
    title: "作品",
    projects: [
      {
        name: "个人介绍官网",
        year: "2026",
        description:
          "本仓库。配置化文案、联系表单，以及基于 MySQL 的注册登录（密码加密、Cookie 会话）。",
        href: "#work",
      },
      {
        name: "品牌落地页",
        year: "2025",
        description: "把产品一句话、使用场景和行动按钮做成可滚动的单页，方便投放和分享。",
        href: "#work",
      },
      {
        name: "内容后台雏形",
        year: "2025",
        description: "给介绍站接上文章与项目条目的编辑入口，避免每次改文案都去翻组件。",
        href: "#work",
      },
    ],
  },
  experience: {
    title: "经历",
    items: [
      {
        period: "2024 — 现在",
        role: "独立全栈 / 产品实现",
        place: "远程",
        detail:
          "一人负责官网与小型业务系统的需求拆解、界面、接口与上线。用 TypeScript 把前后端收在同一套工程里，优先做可维护的交付，而不是一次性页面。",
        highlights: [
          "Next.js App Router 搭建页面与 Route Handler，统一请求封装与错误处理",
          "MySQL 建模与 CRUD；注册登录使用 bcrypt 密码哈希 + JWT / HttpOnly Cookie 会话",
          "落地页与个人站：信息架构、中英双语、响应式排版与基础动效",
          "本地联调到可演示部署，环境变量与数据库脚本一并交付",
        ],
        stack: [
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Node.js",
          "MySQL",
          "REST",
          "JWT",
        ],
      },
      {
        period: "2022 — 2024",
        role: "前端开发",
        place: "互联网 / 外包协作",
        detail:
          "以 React 业务页面为主，对接后端 REST，补齐表单校验、列表筛选与权限相关交互；在协作中逐步覆盖接口联调与简单 Node 脚本。",
        highlights: [
          "复杂表单与表格：校验、分页、状态反馈与边界情况处理",
          "按模块拆分组件，约定 API 字段与前端类型，减少联调返工",
          "参与性能与体验优化：首屏资源、交互反馈、移动端适配",
        ],
        stack: ["JavaScript", "TypeScript", "React", "CSS", "REST", "Git"],
      },
      {
        period: "更早",
        role: "学习与练手项目",
        place: "自学 / 课程项目",
        detail:
          "从静态页与小 demo 过渡到带数据库的完整闭环，建立「页面 → 接口 → 存储」的完整心智模型。",
        highlights: [
          "HTML / CSS / JS 基础与响应式布局",
          "首个全栈练习：登录注册、留言或简单后台增删改查",
        ],
        stack: ["HTML", "CSS", "JavaScript", "MySQL"],
      },
    ],
  },
  collaborate: {
    title: "合作",
    intro:
      "目前以全职机会为主。若有官网、落地页或小型全栈功能的短期协作，也可以邮件说明需求与时间。",
    offers: [
      "个人站 / 公司介绍页 / 产品落地页",
      "Next.js 页面与接口、表单与登录等小功能",
      "已有站点上的模块增补与联调",
    ],
    note: "不接大型业务系统或原生 App。作品与源码见 GitHub，简历可注明「可接受短期远程协作」。",
    cta: "发邮件说明需求",
    mailSubject: "合作咨询",
  },
  contact: {
    title: "联系",
    bodyBefore: "求职沟通、作品反馈或短期协作，都可以留言。也可以直接写信到",
    bodyAfter: "。",
    hint: "姓名、邮箱、GitHub 链接可在站点配置里改成你的真实信息。",
  },
  footer: {
    backToTop: "回到顶部",
  },
  contactForm: {
    name: "你的名字",
    email: "邮箱",
    message: "想说的话",
    submit: "发送留言",
    sending: "发送中…",
    success: "已收到。这是本地接口确认，接入邮箱服务后会真正发到你的信箱。",
    networkError: "网络异常，请稍后重试。",
  },
  loginPage: {
    title: "登录",
    desc: "登录成功后会写入 Cookie，刷新页面仍保持登录状态。",
    goRegister: "注册",
  },
  registerPage: {
    title: "注册",
    descBefore: "数据会写入本地 MySQL 表",
    descAfter: "。",
    goLogin: "登录",
  },
  loginForm: {
    username: "用户名",
    password: "密码",
    submit: "登录",
    submitting: "登录中…",
    loadingSession: "正在读取登录状态…",
    currentUser: "当前登录用户：",
    logout: "退出登录",
    loggedOut: "已退出登录。",
    welcome: (name: string) => `欢迎回来，${name}。`,
    noAccount: "还没有账号？",
    goRegister: "去注册",
    networkError: "网络异常，请稍后重试。",
  },
  registerForm: {
    username: "用户名",
    password: "密码",
    submit: "注册",
    submitting: "注册中…",
    success: "注册成功，现在可以去登录了。",
    hasAccount: "已有账号？",
    goLogin: "去登录",
    networkError: "网络异常，请稍后重试。",
  },
  lang: {
    zh: "中文",
    en: "EN",
    switchAria: "切换语言",
  },
} as const;

const en = {
  meta: {
    titleSuffix: "Frontend / Full-stack",
    description: "Turn complex work into clear, usable products that hold up under scrutiny.",
  },
  brand: {
    name: "HAN",
    fullName: "Han",
    title: "Frontend / Full-stack",
    location: "China",
    email: "han001217@163.com",
  },
  nav: {
    about: "About",
    work: "Work",
    experience: "Experience",
    collaborate: "Collaborate",
    contact: "Contact",
    login: "Log in",
    register: "Sign up",
    aria: "Page sections",
  },
  hero: {
    tagline: "Turn complex work into clear, usable products that hold up under scrutiny.",
    summary:
      "I build personal sites, product landing pages, and small full-stack apps—keeping structure, copy, and interaction as one story, not a pile of features.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "View work",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/hanerni-00/han-portfolio-" },
    { label: "Email", href: "mailto:han001217@163.com" },
  ],
  about: {
    title: "About",
    paragraphs: [
      "I build personal sites, product landing pages, and small full-stack apps—keeping structure, copy, and interaction as one story, not a pile of features.",
      "I work mainly in TypeScript end to end: Next.js for the UI, APIs and MySQL in the same stack, so one person can take a site from design to launch.",
      "I prefer locking information architecture and reading rhythm before styling. Personal sites, company pages, and light backends with auth all grow from the same structure.",
    ],
    skills: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
      { group: "Backend", items: ["Node.js", "MySQL", "REST", "JWT"] },
      { group: "Product", items: ["IA", "Landing pages", "Content structure", "Ship & deliver"] },
    ],
  },
  work: {
    title: "Work",
    projects: [
      {
        name: "Personal site",
        year: "2026",
        description:
          "This repo. Config-driven copy, a contact form, and MySQL sign-up/login with hashed passwords and cookie sessions.",
        href: "#work",
      },
      {
        name: "Brand landing page",
        year: "2025",
        description:
          "A scrollable one-pager for product pitch, use cases, and CTAs—easy to share and run ads against.",
        href: "#work",
      },
      {
        name: "Content admin sketch",
        year: "2025",
        description:
          "Light editing entry points for articles and project entries, so copy changes don’t require digging through components.",
        href: "#work",
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      {
        period: "2024 — Present",
        role: "Independent full-stack",
        place: "Remote",
        detail:
          "Own requirements, UI, APIs, and shipping for personal sites and small product systems. TypeScript end to end in one codebase—favor maintainable delivery over one-off pages.",
        highlights: [
          "Next.js App Router for pages and Route Handlers, with shared HTTP helpers and error handling",
          "MySQL modeling and CRUD; auth with bcrypt hashing plus JWT / HttpOnly cookie sessions",
          "Landing and portfolio sites: IA, bilingual copy, responsive layout, light motion",
          "Hand off runnable demos with env config and database scripts",
        ],
        stack: [
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Node.js",
          "MySQL",
          "REST",
          "JWT",
        ],
      },
      {
        period: "2022 — 2024",
        role: "Frontend engineer",
        place: "Internet / collab projects",
        detail:
          "Built React product screens against REST APIs—forms, lists, filters, and permission-aware flows—while growing into API integration and light Node scripting.",
        highlights: [
          "Complex forms and tables: validation, pagination, status feedback, edge cases",
          "Component boundaries and typed API contracts to cut integration rework",
          "Perf and UX polish: first paint, interaction feedback, mobile layout",
        ],
        stack: ["JavaScript", "TypeScript", "React", "CSS", "REST", "Git"],
      },
      {
        period: "Earlier",
        role: "Learning projects",
        place: "Self-taught / coursework",
        detail:
          "Moved from static pages and demos to closed loops with a database—building a clear model of page → API → storage.",
        highlights: [
          "HTML / CSS / JS fundamentals and responsive layouts",
          "First full-stack practice: auth, messaging, or simple admin CRUD",
        ],
        stack: ["HTML", "CSS", "JavaScript", "MySQL"],
      },
    ],
  },
  collaborate: {
    title: "Collaborate",
    intro:
      "I’m primarily looking for full-time roles. For short collaborations on sites, landing pages, or small full-stack features, email works best—include scope and timing.",
    offers: [
      "Personal / company sites and product landing pages",
      "Next.js UI + APIs, forms, and auth-style features",
      "Module additions and integration on existing sites",
    ],
    note: "I don’t take large business systems or native apps. See GitHub for work; resumes can note “open to short remote collaboration.”",
    cta: "Email with your brief",
    mailSubject: "Collaboration inquiry",
  },
  contact: {
    title: "Contact",
    bodyBefore: "For roles, feedback, or short collaborations, leave a note—or email",
    bodyAfter: ".",
    hint: "Update name, email, and GitHub links in the site config before sharing publicly.",
  },
  footer: {
    backToTop: "Back to top",
  },
  contactForm: {
    name: "Your name",
    email: "Email",
    message: "Message",
    submit: "Send",
    sending: "Sending…",
    success: "Got it. This is a local API confirmation—wire up email delivery to reach your inbox.",
    networkError: "Network error. Please try again.",
  },
  loginPage: {
    title: "Log in",
    desc: "A successful login sets a cookie so you stay signed in after refresh.",
    goRegister: "Sign up",
  },
  registerPage: {
    title: "Sign up",
    descBefore: "Accounts are stored in the local MySQL table",
    descAfter: ".",
    goLogin: "Log in",
  },
  loginForm: {
    username: "Username",
    password: "Password",
    submit: "Log in",
    submitting: "Signing in…",
    loadingSession: "Checking session…",
    currentUser: "Signed in as ",
    logout: "Log out",
    loggedOut: "Signed out.",
    welcome: (name: string) => `Welcome back, ${name}.`,
    noAccount: "No account yet?",
    goRegister: "Sign up",
    networkError: "Network error. Please try again.",
  },
  registerForm: {
    username: "Username",
    password: "Password",
    submit: "Sign up",
    submitting: "Creating…",
    success: "Account created. You can log in now.",
    hasAccount: "Already have an account?",
    goLogin: "Log in",
    networkError: "Network error. Please try again.",
  },
  lang: {
    zh: "中文",
    en: "EN",
    switchAria: "Switch language",
  },
} as const;

type Messages = {
  meta: { titleSuffix: string; description: string };
  brand: {
    name: string;
    fullName: string;
    title: string;
    location: string;
    email: string;
  };
  nav: {
    about: string;
    work: string;
    experience: string;
    collaborate: string;
    contact: string;
    login: string;
    register: string;
    aria: string;
  };
  hero: {
    tagline: string;
    summary: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  socials: ReadonlyArray<{ label: string; href: string }>;
  about: {
    title: string;
    paragraphs: ReadonlyArray<string>;
    skills: ReadonlyArray<{ group: string; items: ReadonlyArray<string> }>;
  };
  work: {
    title: string;
    projects: ReadonlyArray<{
      name: string;
      year: string;
      description: string;
      href: string;
    }>;
  };
  experience: {
    title: string;
    items: ReadonlyArray<{
      period: string;
      role: string;
      place: string;
      detail: string;
      highlights: ReadonlyArray<string>;
      stack: ReadonlyArray<string>;
    }>;
  };
  collaborate: {
    title: string;
    intro: string;
    offers: ReadonlyArray<string>;
    note: string;
    cta: string;
    mailSubject: string;
  };
  contact: {
    title: string;
    bodyBefore: string;
    bodyAfter: string;
    hint: string;
  };
  footer: { backToTop: string };
  contactForm: {
    name: string;
    email: string;
    message: string;
    submit: string;
    sending: string;
    success: string;
    networkError: string;
  };
  loginPage: { title: string; desc: string; goRegister: string };
  registerPage: {
    title: string;
    descBefore: string;
    descAfter: string;
    goLogin: string;
  };
  loginForm: {
    username: string;
    password: string;
    submit: string;
    submitting: string;
    loadingSession: string;
    currentUser: string;
    logout: string;
    loggedOut: string;
    welcome: (name: string) => string;
    noAccount: string;
    goRegister: string;
    networkError: string;
  };
  registerForm: {
    username: string;
    password: string;
    submit: string;
    submitting: string;
    success: string;
    hasAccount: string;
    goLogin: string;
    networkError: string;
  };
  lang: { zh: string; en: string; switchAria: string };
};

export type Dictionary = Messages;

export const dictionaries: Record<Locale, Dictionary> = {
  zh,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
