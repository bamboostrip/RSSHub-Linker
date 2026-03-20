# RSSHub 客户端

基于 **TypeScript + Bun** 的 RSSHub 客户端，轻松获取和管理 RSS 订阅信息。

## ✨ 特性

- 🔷 **TypeScript** - 完整类型定义，类型安全
- 🌅 **早报工具** - 一键获取多个订阅源
- 🎨 **多种格式** - text/json/markdown/brief
- 🤖 **AI 友好** - 格式化输出，适合 AI 总结
- ⚡ **高性能** - 支持 Bun 运行时

## 📦 安装

```bash
# 克隆项目
git clone <your-repo-url>
cd rsshub

# 安装依赖
bun install
```

## 🚀 快速开始

### 获取早报

```bash
# 简要早报（2个订阅源）
bun run dev.ts brief

# 基础早报（3个订阅源）
bun run dev.ts basic

# 科技早报（3个订阅源）
bun run dev.ts tech

# 全部早报（6个订阅源）
bun run dev.ts all

# 自定义订阅源
bun run dev.ts zaobao,kr36,huxiu
```

### CLI 工具

```bash
# 列出所有订阅源
bun run morning-paper/cli.ts list

# 指定格式输出
bun run morning-paper/cli.ts brief --format json
bun run morning-paper/cli.ts brief --format markdown

# 保存到文件
bun run morning-paper/cli.ts brief --output paper.txt
```

## 📰 可用订阅源

| 代码 | 名称 | 说明 |
|------|------|------|
| `zaobao` | 联合早报 | 实时新闻 |
| `zaobaoWorld` | 联合早报国际 | 国际新闻 |
| `huxiu` | 虎嗅 | 专栏文章 |
| `kr36` | 36氪 | 快讯 |
| `sspai` | 少数派 | 最新文章 |
| `huxiuLatest` | 虎嗅最新 | 最新资讯 |

## 🔧 开发

```bash
# 类型检查
bun x tsc --noEmit

# 编译
bun x tsc

# 测试
bun run test-morning.ts

# 验证
bun run verify.ts
```

## 📁 项目结构

```
rsshub/
├── dev.ts                      # 主入口
├── morning-paper/
│   ├── types.ts                # 类型定义
│   ├── config.ts               # 订阅源配置
│   ├── fetch.ts                # 数据获取
│   ├── formatter.ts            # 格式化
│   └── cli.ts                  # CLI 工具
└── src/
    ├── index.ts                # RSSHub 客户端
    └── types.ts                # 类型定义
```

## 📝 配置

### 添加自定义订阅源

编辑 `morning-paper/config.ts`：

```typescript
export const morningPaperSources: SourceConfigs = {
  mySource: {
    name: '我的订阅源',
    route: '/path/to/route',
    description: '描述'
  },
  // ...
};
```

### 环境变量

创建 `.env` 文件：

```env
# 抑制警告日志
SUPPRESS_WARNINGS=true

# 请求延迟（毫秒）
REQUEST_DELAY=1000
```

## ⚠️ 注意事项

### 关于警告信息

运行时可能会看到 `Cache not available` 警告，这是正常的，**不影响任何功能**。

这个警告来自 RSSHub npm 包，表示没有配置 Redis 缓存。对于个人使用完全没问题。

如果想隐藏警告：

```bash
# Windows PowerShell
bun run dev.ts brief 2>$null

# Linux/Mac
bun run dev.ts brief 2>/dev/null
```

## 🤖 与 AI 集成

### 方式 1: 复制粘贴

```bash
bun run dev.ts brief
```

复制输出内容，发送给 AI：

```
请帮我总结以下早报，提取重点：
[粘贴内容]
```

### 方式 2: JSON 格式

```bash
bun run morning-paper/cli.ts brief --format json > paper.json
```

将 JSON 发送给 AI API 处理。

## 📚 示例

### 基础使用

```typescript
import { fetchMorningPapers } from './morning-paper/fetch.js';
import { formatAsPlainText } from './morning-paper/formatter.js';

const sources = [
  { name: '联合早报', route: '/zaobao/realtime', description: '...' },
  { name: '36氪', route: '/36kr/news/latest', description: '...' }
];

const results = await fetchMorningPapers(sources);
const data = results.map(r => r.success ? r.data : null);
const output = formatAsPlainText(sources, data);

console.log(output);
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 🔗 相关资源

- [RSSHub 官方文档](https://docs.rsshub.app/)
- [RSSHub 路由列表](https://docs.rsshub.app/routes/)
- [Bun 文档](https://bun.sh/docs)
- [TypeScript 文档](https://www.typescriptlang.org/docs/)


### 使用 bun

```bash
bun install
```

### 使用 pnpm

```bash
pnpm install
```

## 快速开始

### 基础使用

```javascript
import { RSSHubClient } from './src/index.js';

const client = new RSSHubClient('https://rsshub.app');

// 获取 GitHub Trending
await client.fetchAndDisplay('/github/trending/daily');
```

### 运行示例

```bash
# 基础使用示例
npm run test

# Bilibili 订阅示例
npm run bilibili

# Telegram 频道示例
npm run telegram
```

### 使用 CLI 工具

```bash
# 获取指定订阅
node src/cli.js get /github/trending/daily

# GitHub Trending
node src/cli.js github

# Bilibili 用户视频
node src/cli.js bilibili --type user/video --id 2267573

# Telegram 频道
node src/cli.js telegram awesomeRSSHub

# Hacker News
node src/cli.js hackernews --limit 5

# V2EX
node src/cli.js v2ex --type latest

# 测试连接
node src/cli.js test
```

## API 文档

### RSSHubClient

#### 构造函数

```javascript
new RSSHubClient(baseUrl = 'https://rsshub.app')
```

- `baseUrl`: RSSHub 实例地址，默认为官方实例

#### 方法

##### getRSS(path, params)

获取原始 XML 格式的 RSS 内容

```javascript
const xml = await client.getRSS('/github/trending/daily');
```

##### getRSSParsed(path, params)

获取并解析 RSS 内容为 JSON 对象

```javascript
const data = await client.getRSSParsed('/github/trending/daily');
```

##### fetchAndDisplay(path, params)

获取订阅并格式化显示

```javascript
await client.fetchAndDisplay('/github/trending/daily');
```

##### parseXML(xml)

解析 XML 字符串为对象

```javascript
const data = await client.parseXML(xmlString);
```

## 常用路由示例

### GitHub

```javascript
// GitHub Trending
'/github/trending/daily'
'/github/trending/weekly'

// GitHub 用户动态
'/github/issue/:owner/:repo'
```

### Bilibili

```javascript
// 番剧订阅
'/bilibili/bangumi/media/9192'

// 用户动态
'/bilibili/user/dynamic/2267573'

// 用户投稿
'/bilibili/user/video/2267573'

// 分区视频
'/bilibili/part/1'
```

### Telegram

```javascript
// 频道订阅
'/telegram/channel/awesomeRSSHub'
'/telegram/channel/sdujesse'
```

### 其他

```javascript
// Hacker News
'/hackernews/story'

// V2EX
'/v2ex/latest'
'/v2ex/hot'
'/v2ex/tech'

// 知乎
'/zhihu/people/activities/pengpengzhou'
'/zhihu/column/bymessage'

// 微博
'/weibo/user/qiangtaobao'

// Twitter
'/twitter/user/elonmusk'
```

## 参数配置

RSSHub 支持多种通用参数：

### 查询参数示例

```javascript
// 限制数量
await client.fetchAndDisplay('/hackernews/story', { limit: 5 });

// 禁用缓存
const client = new RSSHubClient('https://rsshub.app');
```

### 自定义实例

```javascript
// 使用自部署的实例
const client = new RSSHubClient('https://your-rsshub-instance.com');
```

## 项目结构

```
rsshub-client/
├── package.json           # 项目配置
├── README.md             # 项目文档
└── src/
    ├── index.js          # 主客户端类
    ├── cli.js            # 命令行工具
    └── examples/         # 示例代码
        ├── basic-usage.js    # 基础使用
        ├── bilibili.js       # Bilibili 订阅
        └── telegram.js       # Telegram 订阅
```

## 依赖项

- `rsshub`: RSSHub 核心
- `axios`: HTTP 客户端
- `xml2js`: XML 解析器
- `commander`: CLI 框架
- `chalk`: 终端颜色输出

## 注意事项

1. 部分订阅源可能有访问频率限制
2. 建议合理设置请求间隔，避免过度请求
3. Telegram 频道 ID 不需要包含 `@` 符号
4. 某些路由可能需要额外的参数配置

## 相关资源

- [RSSHub 官方文档](https://docs.rsshub.app/)
- [RSSHub 路由文档](https://docs.rsshub.app/routes/)
- [RSSHub 官方实例](https://rsshub.app)

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
