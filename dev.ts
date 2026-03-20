#!/usr/bin/env node

/**
 * 开发入口文件
 * 支持快速调用早报功能
 * 
 * 使用方式:
 * bun dev                    # 获取全部早报
 * bun dev basic              # 获取基础早报
 * bun dev tech               # 获取科技早报
 * bun dev zaobao,kr36,huxiu  # 自定义订阅源
 */

// 抑制 RSSHub 的警告日志（可选）
if (process.env.SUPPRESS_WARNINGS !== 'false') {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    const message = args.join(' ');
    if (
      message.includes('Cache not available') ||
      message.includes('ambiguous argument') ||
      message.includes('fatal:')
    ) {
      return; // 抑制这些警告
    }
    originalError(...args);
  };
}

import { morningPaperSources, morningPaperPresets } from './morning-paper/config.js';
import { fetchPreset, fetchMorningPapers } from './morning-paper/fetch.js';
import { formatAsPlainText } from './morning-paper/formatter.js';
import type { SourceConfig } from './morning-paper/types.js';

// 获取命令行参数
const args = process.argv.slice(2);
const input = args[0] || 'all';

async function main(): Promise<void> {
  console.log('🌅 早报获取工具\n');
  console.log('='.repeat(60) + '\n');

  let sources: SourceConfig[];
  let data: Awaited<ReturnType<typeof fetchMorningPapers>>;

  // 判断是预设还是自定义订阅源
  if (morningPaperPresets[input]) {
    // 使用预设
    console.log(`使用预设: ${input}\n`);
    const sourceKeys = morningPaperPresets[input];
    sources = sourceKeys.map(key => morningPaperSources[key as keyof typeof morningPaperSources]);
    data = await fetchPreset(input, { morningPaperPresets, morningPaperSources });
  } else {
    // 自定义订阅源（逗号分隔）
    const sourceKeys = input.split(',').map(s => s.trim());
    const sourceArray = sourceKeys.map(key => {
      const source = morningPaperSources[key as keyof typeof morningPaperSources];
      if (!source) {
        console.warn(`警告: 订阅源 "${key}" 不存在，已跳过`);
      }
      return source;
    }).filter((s): s is typeof morningPaperSources[keyof typeof morningPaperSources] => s !== undefined);
    
    if (sourceArray.length === 0) {
      console.error('❌ 错误: 没有有效的订阅源');
      console.log('\n可用的订阅源:');
      (Object.keys(morningPaperSources) as Array<keyof typeof morningPaperSources>).forEach(key => {
        console.log(`  - ${key}: ${morningPaperSources[key].name}`);
      });
      process.exit(1);
    }
    
    sources = sourceArray;
    data = await fetchMorningPapers(sourceArray);
  }

  // 提取成功获取的数据
  const successfulData = data.map(d => d.success ? d.data! : null);
  const successfulSources = sources.filter((_, i) => data[i].success);

  if (successfulSources.length === 0) {
    console.error('❌ 错误: 所有订阅源都获取失败');
    process.exit(1);
  }

  // 格式化并输出
  const output = formatAsPlainText(successfulSources, successfulData);
  console.log('\n' + output);
  
  console.log('='.repeat(60));
  console.log(`\n✅ 成功获取 ${successfulSources.length}/${sources.length} 个订阅源`);
  console.log(`📅 生成时间: ${new Date().toLocaleString('zh-CN')}\n`);
}

main().catch((error) => {
  const err = error as Error;
  console.error('❌ 发生错误:', err.message);
  process.exit(1);
});
