# RSSHub 客户端

一个基于 **TypeScript + Node.js/Bun** 的 RSSHub 客户端，用于轻松获取和管理 RSS 订阅信息。

## ✨ 100% TypeScript - 类型安全，易于维护！

**项目已完成 TypeScript 迁移，所有功能测试通过！** [查看迁移详情 →](MIGRATION_COMPLETE.md)

## ⭐ 早报获取工具

一键获取多个早报订阅源，格式化输出，适合交给 AI 总结！

```bash
# 快速开始
bun run dev.ts brief

# 获取全部早报
bun run dev.ts all

# 自定义订阅源
bun run dev.ts zaobao,kr36,huxiu
```

**[查看早报工具快速指南 →](QUICKSTART.md)**

## 功能特性

- 🔷 **100% TypeScript** - 完整的类型定义，类型安全
- 🌅 **早报获取工具** - 一键获取多个订阅源的早报资讯
- ✅ **零类型错误** - 所有代码通过类型检查
- 🎯 **智能提示** - IDE 自动补全和类型提示
- 🚀 简单易用的 API
- 📡 支持所有 RSSHub 路由
- 🔧 自动 XML 解析为 JSON
- 🎨 多种输出格式（text/json/markdown/brief）
- 💻 功能强大的 CLI 工具
- ⚡ 支持 Node.js 和 Bun 运行时
- 🤖 适合 AI 集成和处理

## 安装

### 使用 npm

```bash
npm install
```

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
