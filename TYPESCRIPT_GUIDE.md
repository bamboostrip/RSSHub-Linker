# TypeScript 使用指南

## 🎯 快速开始

### 方式 1: 使用 Bun (推荐)

Bun 原生支持 TypeScript，无需额外配置：

```bash
# 运行主程序
bun run dev.ts brief
bun run dev.ts all
bun run dev.ts basic

# 测试
bun run test-morning.ts

# CLI 工具
bun run morning-paper/cli.ts list
bun run morning-paper/cli.ts brief --format json
```

### 方式 2: 使用 tsx

tsx 是一个快速的 TypeScript 执行器：

```bash
# 运行程序
npx tsx dev.ts brief
npx tsx dev.ts all

# 或安装后使用
npm install -g tsx
tsx dev.ts brief
```

### 方式 3: 编译后运行

```bash
# 编译 TypeScript
npm run build

# 运行编译后的 JavaScript
node dist/dev.js brief
```

## 📁 项目结构

```
rsshub/
├── tsconfig.json              # TypeScript 配置
├── package.json
├── dev.ts                     # 主入口
├── test-morning.ts           # 测试脚本
├── src/
│   ├── index.ts              # RSSHub 客户端
│   ├── types.ts              # 类型定义
│   └── examples/
│       ├── bilibili.ts       # 示例：Bilibili
│       └── telegram.ts       # 示例：Telegram
└── morning-paper/
    ├── types.ts              # 早报工具类型定义
    ├── config.ts             # 订阅源配置
    ├── fetch.ts              # 数据获取
    ├── formatter.ts          # 格式化工具
    └── cli.ts                # CLI 工具
```

## 🔧 配置说明

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",           // 编译目标
    "module": "ESNext",           // 模块系统
    "moduleResolution": "bundler", // 模块解析
    "strict": true,               // 严格模式
    "esModuleInterop": true,      // ES 模块兼容
    "skipLibCheck": true,         // 跳过库文件检查
    "declaration": true,          // 生成 .d.ts 文件
    "sourceMap": true             // 生成 source map
  }
}
```

## 📝 类型定义

### 使用类型

```typescript
import type { SourceConfig, RSSFeed, FetchResult } from './morning-paper/types.js';

// 定义变量
const source: SourceConfig = {
  name: '测试',
  route: '/test',
  description: '测试订阅源'
};

// 函数类型注解
async function fetchSource(source: SourceConfig): Promise<FetchResult> {
  // ...
  return { success: true, data };
}
```

### 类型文件

1. **src/types.ts** - RSSHub 客户端类型
2. **morning-paper/types.ts** - 早报工具类型

## 🛠️ 开发工作流

### 1. 类型检查

```bash
# 仅检查类型，不生成文件
tsc --noEmit

# 或使用 npm script
npm run type-check
```

### 2. 编译

```bash
# 一次性编译
tsc

# 监听模式（自动重新编译）
tsc --watch
```

### 3. 运行

```bash
# 开发模式（直接运行 TS）
bun run dev.ts brief

# 生产模式（编译后运行）
npm run build
node dist/dev.js brief
```

## 💡 TypeScript 最佳实践

### 1. 使用类型注解

```typescript
// ✅ 好 - 明确类型
function formatData(data: RSSFeed[]): string {
  return JSON.stringify(data);
}

// ❌ 避免 - any 类型
function formatData(data: any): any {
  return JSON.stringify(data);
}
```

### 2. 使用类型守卫

```typescript
function isSuccess(result: FetchResult): result is { success: true; data: RSSFeed } {
  return result.success;
}

if (isSuccess(result)) {
  // TypeScript 知道这里 result.data 存在
  console.log(result.data.title);
}
```

### 3. 可选参数

```typescript
function fetchSources(
  sources: string[],
  options?: { format?: 'text' | 'json'; limit?: number }
): Promise<void> {
  const format = options?.format || 'text';
  const limit = options?.limit || 10;
  // ...
}
```

### 4. 导入断言

```typescript
// ✅ TypeScript 正确导入
import { RSSHubClient } from './src/index.js';

// ❌ 不要包含 .ts 扩展名
import { RSSHubClient } from './src/index';
```

## 🐛 常见问题

### Q1: 为什么导入路径是 `.js` 而不是 `.ts`？

A: TypeScript 编译后会生成 `.js` 文件，导入时使用 `.js` 是为了保持一致性。TypeScript 编译器会自动处理。

```typescript
// ✅ 正确
import { foo } from './bar.js';

// ❌ 错误
import { foo } from './bar.ts';
```

### Q2: 如何处理第三方库的类型？

A: 安装对应的 `@types/` 包：

```bash
# 安装类型定义
bun add -D @types/node @types/xml2js

# 或使用 npm
npm install --save-dev @types/node @types/xml2js
```

### Q3: 类型错误 "Cannot find module"

A: 确保：
1. `tsconfig.json` 配置正确
2. 安装了必要的 `@types/` 包
3. 导入路径使用 `.js` 扩展名

### Q4: 如何跳过类型检查？

A: 使用 `@ts-ignore` 或 `@ts-expect-error`：

```typescript
// @ts-ignore - 跳过下一行的类型检查
const data = require('some-module');

// @ts-expect-error - 期望有错误
const value: any = someFunction();
```

### Q5: Bun 和 tsx 有什么区别？

A: 
- **Bun**: 完整的 JavaScript 运行时，原生支持 TypeScript
- **tsx**: 专门的 TypeScript 执行器，可以和 Node.js 一起使用

推荐使用 Bun，因为：
- 更快的启动速度
- 原生 TypeScript 支持
- 内置包管理器

## 📚 学习资源

- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [TypeScript 深入理解](https://basarat.gitbook.io/typescript/)
- [tsx 文档](https://tsx.is/)
- [Bun TypeScript 支持](https://bun.sh/docs/typescript)

## 🚀 下一步

1. 阅读 [TYPESCRIPT_MIGRATION.md](TYPESCRIPT_MIGRATION.md) 了解迁移详情
2. 查看 [类型定义文件](src/types.ts) 了解可用类型
3. 开始编码，享受类型安全！

## ✅ 优势总结

使用 TypeScript 的好处：

✅ **类型安全** - 编译时捕获错误
✅ **智能提示** - IDE 自动补全
✅ **重构友好** - 轻松重命名和移动代码
✅ **自文档化** - 类型即文档
✅ **更易维护** - 大型项目更易理解
✅ **生态系统** - 现代 JavaScript 标准
