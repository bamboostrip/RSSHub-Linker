# 早报获取工具使用指南

## 简介

这是一个专门用于获取多个早报订阅源的工具，可以将获取的数据交给 AI 进行总结归纳。

## 快速开始

### 方式 1: 使用 Bun（推荐）

```bash
# 获取全部早报
bun dev

# 获取基础早报（快速浏览）
bun dev basic

# 获取科技早报
bun dev tech

# 获取国际早报
bun dev international

# 获取简要早报
bun dev brief

# 自定义订阅源（逗号分隔）
bun dev zaobao,kr36,huxiu
```

### 方式 2: 使用 npm scripts

```bash
# 获取全部早报
npm run morning

# 获取基础早报
npm run morning:basic

# 获取科技早报
npm run morning:tech

# 获取国际早报
npm run morning:intl

# 获取简要早报
npm run morning:brief
```

### 方式 3: 使用 CLI 工具（功能最全）

```bash
# 获取指定预设
node morning-paper/cli.js all
node morning-paper/cli.js basic
node morning-paper/cli.js tech

# 输出 JSON 格式（适合程序处理）
node morning-paper/cli.js basic --format json

# 输出 Markdown 格式
node morning-paper/cli.js basic --format markdown

# 输出简洁列表
node morning-paper/cli.js basic --format brief

# 保存到文件
node morning-paper/cli.js basic --output morning-paper.txt

# 自定义订阅源
node morning-paper/cli.js --sources zaobao,kr36,huxiu --format json

# 列出所有可用订阅源
node morning-paper/cli.js list
```

## 可用订阅源

| 代码 | 名称 | 说明 |
|------|------|------|
| `zaobao` | 联合早报 - 实时新闻 | 新加坡联合早报实时新闻 |
| `zaobaoWorld` | 联合早报 - 国际新闻 | 联合早报国际新闻 |
| `huxiu` | 虎嗅 - 专栏 | 虎嗅网专栏文章 |
| `kr36` | 36氪 - 快讯 | 36氪最新快讯 |
| `sspai` | 少数派 - 最新文章 | 少数派最新文章 |
| `huxiuLatest` | 虎嗅 - 最新 | 虎嗅网最新资讯 |

## 预设组合

| 预设 | 包含订阅源 | 说明 |
|------|-----------|------|
| `all` | 全部订阅源 | 获取所有早报 |
| `basic` | zaobao, kr36, huxiu | 基础早报，快速浏览 |
| `international` | zaobao, zaobaoWorld | 国际新闻 |
| `tech` | huxiu, kr36, sspai | 科技资讯 |
| `brief` | zaobao, kr36 | 简要早报 |

## 输出格式

### 1. Text 文本格式（默认）

适合人类阅读和 AI 处理：

```
# 早报摘要 - 2026/3/20 08:00:00
============================================================

## 📰 联合早报 - 实时新闻
----------------------------------------
简介: 实时新闻
更新时间: Thu, 20 Mar 2026 00:00:00 GMT

### [1] 新闻标题
📅 Thu, 20 Mar 2026 00:00:00 GMT
🔗 https://...
📝 新闻摘要...
```

### 2. JSON 格式

适合程序处理：

```json
{
  "timestamp": "2026-03-20T00:00:00.000Z",
  "date": "2026/3/20 08:00:00",
  "sources": [
    {
      "name": "联合早报 - 实时新闻",
      "status": "success",
      "articleCount": 20,
      "articles": [...]
    }
  ]
}
```

### 3. Markdown 格式

适合展示和文档：

```markdown
# 🌅 早报摘要

**生成时间**: 2026/3/20 08:00:00

---

## 📰 联合早报 - 实时新闻

### 新闻标题

[🔗 阅读原文](https://...)

新闻摘要...
```

### 4. Brief 简洁格式

快速浏览：

```
🌅 早报速览 - 2026/3/20
============================================================

【联合早报 - 实时新闻】
  1. 新闻标题1
  2. 新闻标题2
  ...
```

## 与 AI 集成

### 方式 1: 输出文本给 AI

```bash
# 获取文本格式，直接复制给 AI
bun dev basic

# 或保存到文件
node morning-paper/cli.js basic --output paper.txt
```

然后粘贴给 AI：
```
请帮我总结以下早报内容，提取重点：

[粘贴早报内容]
```

### 方式 2: 输出 JSON 给 AI

```bash
# 获取 JSON 格式
bun run zaobao,kr36,huxiu > morning-paper.json
```

AI 可以更好地处理结构化数据：
```json
// AI 可以分析这个 JSON，提取重点、分类、总结等
```

### 方式 3: 在代码中集成

```javascript
import { fetchPreset } from './morning-paper/fetch.js';
import { formatAsJSON } from './morning-paper/formatter.js';

// 获取数据
const data = await fetchPreset('basic', config);
const json = formatAsJSON(sources, data);

// 发送给 AI API
const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        model: 'gpt-4',
        messages: [
            { role: 'system', content: '你是一个新闻助手，负责总结早报' },
            { role: 'user', content: `请总结以下早报内容：\n${JSON.stringify(json)}` }
        ]
    })
});
```

## 定时任务

### 使用 cron（Linux/Mac）

```bash
# 每天早上 8 点获取早报
0 8 * * * cd /path/to/rsshub && bun dev basic >> /path/to/logs/morning-paper.log 2>&1
```

### 使用 Windows 任务计划程序

1. 打开"任务计划程序"
2. 创建基本任务
3. 设置触发器（每天早上 8 点）
4. 操作：运行程序
   - 程序：`bun`
   - 参数：`dev basic`
   - 起始于：`d:\AllCode\project\rsshub`

### 使用 Node.js 定时器

```javascript
import { cron } from 'bun';

// 每天早上 8 点运行
cron('0 8 * * *', () => {
    console.log('开始获取早报...');
    // 获取并发送通知等
});
```

## 自定义订阅源

编辑 [morning-paper/config.js](morning-paper/config.js) 添加你自己的订阅源：

```javascript
export const morningPaperSources = {
    // 添加新的订阅源
    mySource: {
        name: '我的订阅源',
        route: '/path/to/route',
        description: '描述'
    }
};
```

## 常见问题

### Q: 为什么有些订阅源获取失败？

A: 可能的原因：
- RSSHub 实例访问限制
- 订阅源网站结构变化
- 网络连接问题

可以尝试：
1. 更换其他 RSSHub 实例
2. 等待一段时间后重试
3. 使用 RSSHub npm 包本地生成

### Q: 如何提高获取速度？

A: 
1. 使用 `brief` 预设（订阅源更少）
2. 使用 Bun 运行（性能更好）
3. 考虑部署自己的 RSSHub 实例

### Q: 数据可以直接给 AI 吗？

A: 可以！推荐使用 `text` 或 `json` 格式：
- `text` 格式：适合直接粘贴给 AI
- `json` 格式：适合 AI API 处理

## 示例输出

查看以下文件查看输出示例：
- [morning-paper/examples/basic.txt](morning-paper/examples/basic.txt) - 基础早报文本格式
- [morning-paper/examples/basic.json](morning-paper/examples/basic.json) - 基础早报 JSON 格式

## 下一步

1. 运行 `bun dev basic` 测试获取基础早报
2. 运行 `node morning-paper/cli.js list` 查看所有订阅源
3. 根据需要自定义订阅源组合
4. 集成到你的 AI 工作流中
