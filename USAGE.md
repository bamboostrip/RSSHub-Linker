# RSSHub 客户端使用指南

## 目录

1. [快速开始](#快速开始)
2. [安装依赖](#安装依赖)
3. [运行示例](#运行示例)
4. [API 使用](#api-使用)
5. [CLI 工具](#cli-工具)
6. [常用订阅路由](#常用订阅路由)
7. [进阶使用](#进阶使用)

## 快速开始

### 1. 安装依赖

使用你喜欢的包管理器：

```bash
# npm
npm install

# bun
bun install

# pnpm
pnpm install
```

### 2. 运行基础示例

```bash
npm run test
```

这将运行基础使用示例，展示如何获取 GitHub Trending、V2EX 等订阅。

## 运行示例

项目提供了多个示例文件：

```bash
# 基础使用
npm run test

# Bilibili 订阅
npm run bilibili

# Telegram 频道
npm run telegram

# 使用 npm 包方式
node src/examples/npm-package.js

# Bun 运行时示例
bun run src/examples/bun-example.js
```

## API 使用

### 创建客户端

```javascript
import { RSSHubClient } from './src/index.js';

// 使用默认实例（https://rsshub.app）
const client = new RSSHubClient();

// 使用自定义实例
const client = new RSSHubClient('https://your-instance.com');
```

### 获取并显示订阅

```javascript
// 获取 GitHub Trending 并自动格式化显示
await client.fetchAndDisplay('/github/trending/daily');
```

### 获取原始数据

```javascript
// 获取原始 XML
const xml = await client.getRSS('/github/trending/daily');
console.log(xml);

// 获取解析后的 JSON
const data = await client.getRSSParsed('/github/trending/daily');
console.log(data);
```

### 处理数据

```javascript
const data = await client.getRSSParsed('/github/trending/daily');

if (data.rss && data.rss.channel) {
    const channel = data.rss.channel;
    console.log('标题:', channel.title);
    console.log('描述:', channel.description);
    
    // 遍历文章
    const items = Array.isArray(channel.item) ? channel.item : [channel.item];
    items.forEach(item => {
        console.log('- ' + item.title);
        console.log('  ' + item.link);
    });
}
```

## CLI 工具

项目包含一个功能丰富的命令行工具：

### 基本用法

```bash
# 获取指定订阅
node src/cli.js get /github/trending/daily

# 输出 JSON 格式
node src/cli.js get /github/trending/daily --json

# 输出原始 XML
node src/cli.js get /github/trending/daily --raw

# 使用自定义实例
node src/cli.js get /v2ex/latest --base https://your-instance.com
```

### 快捷命令

```bash
# GitHub Trending
node src/cli.js github --period daily
node src/cli.js github --period weekly

# Bilibili
node src/cli.js bilibili --type user/video --id 2267573

# Telegram 频道
node src/cli.js telegram awesomeRSSHub

# Hacker News
node src/cli.js hackernews --limit 10

# V2EX
node src/cli.js v2ex --type latest
node src/cli.js v2ex --type hot
node src/cli.js v2ex --type tech

# 测试连接
node src/cli.js test
```

## 常用订阅路由

### GitHub

```javascript
// 每日趋势
'/github/trending/daily'

// 每周趋势
'/github/trending/weekly'

// 每月趋势
'/github/trending/monthly'

// 仓库的 Issue
'/github/issue/owner/repo'
```

### Bilibili

```javascript
// 番剧（使用 media_id）
'/bilibili/bangumi/media/9192'

// 用户动态
'/bilibili/user/dynamic/2267573'

// 用户投稿
'/bilibili/user/video/2267573'

// UP 主关注的番剧
'/bilibili/user/bangumi/2267573'

// 分区视频（1=动画，2=音乐，等等）
'/bilibili/part/1'
```

### Telegram

```javascript
// 频道订阅（不包含 @ 符号）
'/telegram/channel/awesomeRSSHub'

// 使用频道 ID
'/telegram/channel/sdujesse'
```

### 社交媒体

```javascript
// Twitter 用户推文
'/twitter/user/elonmusk'

// 微博用户
'/weibo/user/qiangtaobao'

// 知乎用户动态
'/zhihu/people/activities/pengpengzhou'

// 知乎专栏
'/zhihu/column/bymessage'
```

### 技术社区

```javascript
// Hacker News
'/hackernews/story'

// V2EX 最新
'/v2ex/latest'

// V2EX 热门
'/v2ex/hot'

// V2EX 技术
'/v2ex/tech'

// 掘金前端
'/juejin/category/frontend'

// Indie Hackers
'/indiehackers'
```

### 新闻媒体

```javascript
// 36氪快讯
'/36kr/news/latest'

// 少数派最新文章
'/sspai/latest'

// 机核最新文章
'/gcores/news'
```

## 进阶使用

### 使用参数过滤

```javascript
// 限制返回数量
const data = await client.getRSSParsed('/hackernews/story', {
    limit: 5
});

// 其他可能的参数（取决于具体路由）
const data = await client.getRSSParsed('/some/route', {
    filter: 'keyword',
    full_text: 1
});
```

### 错误处理

```javascript
try {
    const data = await client.getRSSParsed('/some/route');
    // 处理数据
} catch (error) {
    if (error.message.includes('404')) {
        console.log('路由不存在');
    } else if (error.message.includes('timeout')) {
        console.log('请求超时');
    } else {
        console.log('其他错误:', error.message);
    }
}
```

### 批量获取

```javascript
const feeds = [
    '/github/trending/daily',
    '/v2ex/latest',
    '/hackernews/story'
];

for (const feed of feeds) {
    try {
        console.log(`正在获取: ${feed}`);
        await client.fetchAndDisplay(feed);
        
        // 添加延迟避免请求过快
        await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
        console.error(`失败: ${feed}`, error.message);
    }
}
```

### 自定义实例配置

如果你有自己的 RSSHub 实例：

```javascript
// 使用自部署的实例
const client = new RSSHubClient('https://your-rsshub-instance.com');

// 使用其他公共实例
const instances = [
    'https://rsshub.app',
    'https://rss.huaji.app',
    'https://rsshub.qq.org.cn'
];

// 可以随机选择一个实例
const randomInstance = instances[Math.floor(Math.random() * instances.length)];
const client = new RSSHubClient(randomInstance);
```

### 保存到文件

```javascript
import fs from 'fs';

// 保存原始 XML
const xml = await client.getRSS('/github/trending/daily');
fs.writeFileSync('output.xml', xml);

// 保存为 JSON
const data = await client.getRSSParsed('/github/trending/daily');
fs.writeFileSync('output.json', JSON.stringify(data, null, 2));
```

### 定时任务

```javascript
import { setInterval } from 'timers/promises';

async function fetchPeriodically() {
    const client = new RSSHubClient();
    
    for await (const _ of setInterval(60000)) { // 每分钟
        try {
            console.log('更新订阅...');
            await client.fetchAndDisplay('/v2ex/latest');
        } catch (error) {
            console.error('更新失败:', error.message);
        }
    }
}

fetchPeriodically();
```

## 使用 Bun 运行

Bun 提供了更快的性能和原生的 fetch API：

```bash
# 安装依赖
bun install

# 运行示例
bun run src/examples/basic-usage.js
bun run src/examples/bun-example.js

# 使用 Bun 的 HTTP 服务器
bun server.js
```

## 常见问题

### Q: 请求超时怎么办？

A: 可以通过修改请求超时时间：

```javascript
// 在 axios 调用中增加 timeout 配置
// 或在客户端类中修改默认 timeout
```

### Q: 如何查找更多路由？

A: 访问 [RSSHub 路由文档](https://docs.rsshub.app/routes/) 查看所有可用的路由。

### Q: 为什么某些路由无法访问？

A: 可能的原因：
- 路由路径错误
- 目标网站限制访问
- 需要额外的参数配置
- 实例访问频率限制

### Q: 如何提高访问速度？

A: 
1. 使用离你更近的 RSSHub 实例
2. 考虑自己部署 RSSHub 实例
3. 使用 Bun 运行时（性能更好）

## 更多资源

- [RSSHub 官方文档](https://docs.rsshub.app/)
- [RSSHub 路由列表](https://docs.rsshub.app/routes/)
- [RSSHub GitHub](https://github.com/DIYgod/RSSHub)

## 贡献

欢迎提交 Issue 和 Pull Request！
