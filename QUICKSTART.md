# 早报工具 - 快速上手指南

## 🎉 项目已完成！

早报获取工具已经成功创建并测试通过！

## 📝 快速使用

### 方式 1: 最简单（推荐）

```bash
# 获取简要早报（2个订阅源，快速浏览）
bun dev brief

# 或使用 node
node dev.js brief
```

### 方式 2: 使用预设

```bash
# 全部早报（6个订阅源）
bun dev all

# 基础早报（3个订阅源）
bun dev basic

# 科技早报（3个订阅源）
bun dev tech

# 国际早报（2个订阅源）
bun dev international
```

### 方式 3: 自定义订阅源

```bash
# 指定你想要的订阅源（逗号分隔）
bun dev zaobao,kr36,huxiu
bun dev zaobao
bun dev kr36,huxiu,sspai
```

## 📰 可用订阅源

| 代码 | 名称 | 说明 |
|------|------|------|
| `zaobao` | 联合早报 | 新加坡联合早报实时新闻 |
| `zaobaoWorld` | 联合早报国际 | 国际新闻 |
| `huxiu` | 虎嗅专栏 | 虎嗅网专栏文章 |
| `kr36` | 36氪快讯 | 36氪最新快讯 |
| `sspai` | 少数派 | 少数派最新文章 |
| `huxiuLatest` | 虎嗅最新 | 虎嗅网最新资讯 |

## 📋 输出示例

运行后会输出格式化的早报内容：

```
🌅 早报获取工具
============================================================

正在获取: 联合早报 - 实时新闻...
✓ 联合早报 - 实时新闻 - 成功

正在获取: 36氪 - 快讯...
✓ 36氪 - 快讯 - 成功

# 早报摘要 - 2026/3/20 11:01:56
============================================================

## 📰 联合早报 - 实时新闻
----------------------------------------
简介: 新加坡、中国、亚洲和国际的即时新闻...
更新时间: Fri, 20 Mar 2026 03:01:53 GMT

### [1] 美称北京没计划2027攻台 邱垂正：大陆并吞台湾准备没停过
📅 Fri, 20 Mar 2026 02:29:07 GMT
🔗 https://www.zaobao.com/news/china/...
📝 针对美国情报机构认为中国大陆没有计划在2027年...

### [2] 为保护国安利益 澳门允许涉国安法案件闭门审理
...

## 📰 36氪 - 快讯
----------------------------------------
### [1] "粮油大王"被迫易主：创始人家族年营收曾超400亿...
...

============================================================
✅ 成功获取 2/2 个订阅源
📅 生成时间: 2026/3/20 11:01:56
```

## 🤖 与 AI 集成

### 方法 1: 复制粘贴给 AI

1. 运行 `bun dev brief`
2. 复制输出的内容
3. 粘贴给 AI，并提示：
   ```
   请帮我总结以下早报，提取重点：
   [粘贴内容]
   ```

### 方法 2: 保存到文件后发送

```bash
# 保存到文件
bun dev brief > morning-paper.txt

# 然后把文件内容发给 AI
```

### 方法 3: 输出 JSON 格式

```bash
# 使用 CLI 工具输出 JSON
node morning-paper/cli.js brief --format json --output paper.json

# 将 JSON 发送给 AI API 处理
```

## 🛠️ 高级用法

### 使用 CLI 工具（功能更多）

```bash
# 查看所有可用订阅源和预设
node morning-paper/cli.js list

# 输出 Markdown 格式
node morning-paper/cli.js brief --format markdown

# 输出简洁列表
node morning-paper/cli.js brief --format brief

# 保存到文件
node morning-paper/cli.js basic --output my-paper.txt

# 自定义订阅源组合
node morning-paper/cli.js --sources zaobao,kr36 --format json
```

### 定时获取

**Windows 任务计划程序**：
1. 打开"任务计划程序"
2. 创建基本任务
3. 触发器：每天早上 8 点
4. 操作：运行程序
   - 程序：`node`
   - 参数：`dev.js brief`
   - 起始于：`d:\AllCode\project\rsshub`

**Cron（Linux/Mac/Git Bash）**：
```bash
# 每天早上 8 点获取
0 8 * * * cd /path/to/rsshub && node dev.js brief >> morning-paper.log 2>&1
```

## 📁 项目结构

```
rsshub/
├── dev.js                      # 快速入口（bun dev xxx）
├── morning-paper/
│   ├── config.js              # 订阅源配置
│   ├── fetch.js               # 数据获取器
│   ├── formatter.js           # 格式化工具
│   └── cli.js                 # CLI 工具
├── src/
│   └── index.js               # RSSHub 客户端
├── package.json
├── README.md                  # 项目文档
├── USAGE.md                   # 详细使用指南
├── MORNING_PAPER.md           # 早报工具文档
└── QUICKSTART.md              # 本文件
```

## 🎯 常见使用场景

### 场景 1: 每天早上快速浏览

```bash
bun dev brief
```

### 场景 2: 获取科技资讯

```bash
bun dev tech
# 或
bun dev huxiu,kr36,sspai
```

### 场景 3: 获取国际新闻

```bash
bun dev international
# 或
bun dev zaobao,zaobaoWorld
```

### 场景 4: 获取完整早报

```bash
bun dev all
```

### 场景 5: 自定义组合

```bash
# 只要联合早报和36氪
bun dev zaobao,kr36
```

## ⚙️ 自定义订阅源

编辑 `morning-paper/config.js` 添加你自己的订阅源：

```javascript
export const morningPaperSources = {
    // 添加你的订阅源
    mySource: {
        name: '我的订阅源',
        route: '/path/to/route',
        description: '描述'
    }
};
```

然后在 `morningPaperPresets` 中添加预设组合。

## 📚 更多文档

- [README.md](README.md) - 项目整体介绍
- [USAGE.md](USAGE.md) - 详细使用指南
- [MORNING_PAPER.md](MORNING_PAPER.md) - 早报工具详细文档

## ✅ 测试结果

已测试并验证：
- ✅ 联合早报实时新闻 - 正常
- ✅ 36氪快讯 - 正常
- ✅ 格式化输出 - 正常
- ✅ 预设组合 - 正常
- ✅ 自定义订阅源 - 正常

## 🎊 开始使用

现在就试试吧：

```bash
bun dev brief
```

祝你使用愉快！🎉
