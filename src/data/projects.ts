import type { Lang } from '../i18n/content';

export const org = {
  name: 'CeruleanCode',
  github: 'https://github.com/CeruleanCode',
  email: 'ceruleancode@223910.xyz',
  location: 'China',
  method: 'Vibe Coding',
};

export interface ProjectText {
  tagline: string;
  description: string;
  details: string;
  tags: string[];
}

export interface Project {
  name: string;
  url: string;
  language: string;
  license: string;
  platforms: string;
  featured?: boolean;
  archived?: boolean;
  zh: ProjectText;
  en: ProjectText;
}

export const projects: Project[] = [
  {
    name: 'PiliPlus-Next',
    url: 'https://github.com/CeruleanCode/PiliPlus-Next',
    language: 'Dart',
    license: 'GPL-3.0',
    platforms: 'Windows · Android · macOS · iOS',
    featured: true,
    zh: {
      tagline: '你最好的哔哩哔哩伙伴',
      description:
        '基于 PiliPlus 的社区分支，新增「精选」竖向滑动推荐流，并对 Windows、Android、macOS、iOS 四端持续适配与修 Bug。',
      details:
        '把推荐流做成全屏竖向视频流：上下滑动、方向键或滚轮一格一换，弹幕正常滚动，点赞、投币、评论、转发保留原版交互。视频层常驻，翻页只重建文字与按钮，切换不黑屏。',
      tags: ['竖向推荐流', '四端适配', '弹幕', 'Flutter'],
    },
    en: {
      tagline: 'A better bilibili companion',
      description:
        'A community fork of PiliPlus that adds a full-screen vertical Featured feed, with ongoing fixes across Windows, Android, macOS and iOS.',
      details:
        'The feed becomes a full-screen vertical video stream: swipe, arrow keys or the scroll wheel move one item at a time, danmaku keeps scrolling, and like, coin, comment and share keep their original behaviour. The video layer stays mounted, so paging only rebuilds text and controls and the screen never flashes black.',
      tags: ['Vertical feed', 'Four platforms', 'Danmaku', 'Flutter'],
    },
  },
  {
    name: 'dsh-notify',
    url: 'https://github.com/CeruleanCode/dsh-notify',
    language: 'JavaScript',
    license: 'MIT',
    platforms: 'Windows · macOS',
    zh: {
      tagline: 'DeepSeek Harness 的通知中枢',
      description:
        'DeepSeek Harness 通用通知插件：新会话、待审批、任务完成、任务中断都会提醒，窗口在前台时弹应用内 Toast，切走后交给系统通知中心。',
      details:
        '三条通道可分别开关：应用内 Toast、Windows 原生通知、macOS 通知中心。另带通知日志（本地时区，最多 100 条）、子代理静音与「重启不刷屏」——首次加载只播种基线，不会把历史状态补推一遍。',
      tags: ['通知', 'DSH 插件', '零依赖', 'Node'],
    },
    en: {
      tagline: 'Notification hub for DeepSeek Harness',
      description:
        'A notification plugin for DeepSeek Harness: new sessions, pending approvals, finished tasks and interruptions all get announced — as an in-app toast, or through the system notification centre when the window is in the background.',
      details:
        'Three channels switch independently: in-app toasts, native Windows toasts and the macOS notification centre. It also keeps a notification log (local time, 100 entries), mutes sub-agent sessions so fan-out runs stay quiet, and seeds a baseline on start so a restart never replays old state.',
      tags: ['Notifications', 'DSH plugin', 'Zero deps', 'Node'],
    },
  },
  {
    name: 'dsh-downloader',
    url: 'https://github.com/CeruleanCode/dsh-downloader',
    language: 'JavaScript',
    license: 'MIT',
    platforms: 'Windows · macOS · Linux',
    zh: {
      tagline: '给模型用的下载代理',
      description:
        'DeepSeek Harness 下载插件：境外目标自动走插件自带的代理内核，境内直连，一条订阅地址即可，不需要本机装 Clash。',
      details:
        '判定与下载在一次调用里完成，模型不用自己挑路线。支持 ss / trojan / vless / vmess / hysteria2 / socks5 / http 节点，大文件按 Range 分片并发，并把 22 家国内 AI 平台域名固定为直连，节点抖动也不至于断开会话。',
      tags: ['下载代理', 'DSH 插件', '订阅内核', '智能分流'],
    },
    en: {
      tagline: 'A download proxy the model can drive',
      description:
        'A download plugin for DeepSeek Harness: overseas targets go through the plugin\'s own proxy core while domestic ones connect directly. One subscription is enough — no local Clash required.',
      details:
        'Routing and downloading happen inside a single call, so the model never has to pick a route. ss, trojan, vless, vmess, hysteria2, socks5 and http nodes are supported, large files are split into concurrent Range chunks, and 22 domestic AI-platform domains are pinned to direct connections so a flaky node cannot drop the session.',
      tags: ['Download proxy', 'DSH plugin', 'Subscription core', 'Smart routing'],
    },
  },
  {
    name: 'dsh-backup',
    url: 'https://github.com/CeruleanCode/dsh-backup',
    language: 'JavaScript',
    license: 'MIT',
    platforms: 'Windows · macOS · Linux',
    zh: {
      tagline: '一键备份整个 Harness',
      description:
        'DeepSeek Harness 备份与恢复插件：在 Web UI 设置里新增「备份与恢复」页，把工作区、完整对话、附件、设置与记忆数据导出为一个 ZIP 备份包。',
      details:
        '会话文件字节级复制，不解包、不改写，任何会话格式代际都能装进同一个包，宿主升级后照常导入。恢复前先预检，再按合并或覆盖导入，记忆数据恢复后与原本一致。另带零依赖救援控制台，Harness 起不来时也能从备份包恢复。',
      tags: ['备份', 'DSH 插件', '字节级', '零依赖'],
    },
    en: {
      tagline: 'One-click backup for the whole Harness',
      description:
        'A backup and restore plugin for DeepSeek Harness: a Backup & Restore page in the web settings that exports workspaces, full conversations, attachments, settings and memory data into a single ZIP.',
      details:
        'Session files are copied byte-for-byte — never unpacked or rewritten — so every session format generation travels inside the same archive and imports cleanly after a harness upgrade. Restores run a precheck first, then merge or overwrite, and memory data comes back exactly as it was. A zero-dependency rescue console recovers from the archive even when the Harness itself will not start.',
      tags: ['Backup', 'DSH plugin', 'Byte-exact', 'Zero deps'],
    },
  },
  {
    name: 'microsoft-rewards-docker',
    url: 'https://github.com/CeruleanCode/microsoft-rewards-docker',
    language: 'JavaScript',
    license: 'MIT',
    platforms: 'Docker · NAS',
    archived: true,
    zh: {
      tagline: 'NAS 上的积分托管面板（已归档）',
      description:
        '跑在容器里的微软积分自动化：按设定的时间档执行搜索、签到、阅读与活动，多账号互不干扰，结果推送到微信、钉钉、飞书、Telegram 或 QQ。',
      details:
        '已归档为只读仓库，不再维护、不再更新镜像。微软的自动化检测明显收紧，继续使用有清零积分乃至封号的风险——需要积分建议走官方渠道。代码留在这里供技术研究参考。',
      tags: ['Docker', 'WebUI', '多账号', '已归档'],
    },
    en: {
      tagline: 'A Rewards control panel for NAS (archived)',
      description:
        'Microsoft Rewards automation that runs in a container: searches, sign-ins, reading and activities on a schedule you pick, multiple accounts kept apart, results pushed to WeChat, DingTalk, Feishu, Telegram or QQ.',
      details:
        'Archived and read-only: no more maintenance, no more image updates. Microsoft has tightened automated detection considerably, so continuing to run it risks points being zeroed and the account being banned — use official channels instead. The code stays here as a reference.',
      tags: ['Docker', 'WebUI', 'Multi-account', 'Archived'],
    },
  },
];

export const maintained = projects.filter((p) => !p.archived);
export const archivedProjects = projects.filter((p) => p.archived);
export const featured = projects.find((p) => p.featured) ?? projects[0];

export const projectText = (project: Project, lang: Lang): ProjectText => project[lang];
