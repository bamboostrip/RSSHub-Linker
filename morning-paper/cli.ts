#!/usr/bin/env node

/**
 * 早报获取 CLI 工具
 * 
 * 使用方式:
 * bun dev morning-paper              # 获取全部早报
 * bun dev morning-paper basic        # 获取基础早报
 * bun dev morning-paper tech         # 获取科技早报
 * bun dev morning-paper --format json  # 输出 JSON 格式
 * bun dev morning-paper --output output.txt  # 保存到文件
 */
import { Command } from 'commander';
import fs from 'fs';
import { morningPaperSources, morningPaperPresets } from './config.js';
import { fetchPreset, fetchMorningPapers } from './fetch.js';
import { formatAsPlainText, formatAsJSON, formatAsMarkdown, formatAsBriefList } from './formatter.js';
import type { OutputFormat, SourceConfig } from './types.js';

const program = new Command();

program
  .name('morning-paper')
  .description('早报获取工具 - 获取多个订阅源的早报资讯')
  .version('1.0.0')
  .argument('[preset]', '预设组合名称 (all/basic/international/tech/brief)', 'all')
  .option('-f, --format <format>', '输出格式 (text/json/markdown/brief)', 'text')
  .option('-o, --output <file>', '保存到文件')
  .option('-s, --sources <sources>', '指定订阅源（逗号分隔，如: zaobao,kr36,huxiu）')
  .option('--no-save', '不保存到文件，只打印到控制台')
  .action(async (preset: string, options: {
    format: OutputFormat;
    output?: string;
    sources?: string;
    save: boolean;
  }) => {
    try {
      let sources: SourceConfig[];
      let data: Awaited<ReturnType<typeof fetchMorningPapers>>;

      // 如果指定了具体订阅源
      if (options.sources) {
        const sourceKeys = options.sources.split(',').map(s => s.trim());
        const sourceArray = sourceKeys.map(key => {
          const source = morningPaperSources[key as keyof typeof morningPaperSources];
          if (!source) {
            console.warn(`警告: 订阅源 "${key}" 不存在，已跳过`);
            return null;
          }
          return source;
        }).filter((s): s is SourceConfig => s !== null);
        
        if (sourceArray.length === 0) {
          console.error('错误: 没有有效的订阅源');
          process.exit(1);
        }
        
        sources = sourceArray;
        data = await fetchMorningPapers(sourceArray);
      } else {
        // 使用预设
        const presetKeys = morningPaperPresets[preset];
        if (!presetKeys) {
          console.error(`错误: 预设 "${preset}" 不存在`);
          console.log('可用的预设:', Object.keys(morningPaperPresets).join(', '));
          process.exit(1);
        }
        
        sources = presetKeys.map(key => morningPaperSources[key as keyof typeof morningPaperSources]);
        data = await fetchPreset(preset, { morningPaperPresets, morningPaperSources });
      }

      // 提取成功获取的数据
      const successfulData = data.map(d => d.success ? d.data! : null);
      const successfulSources = sources.filter((_, i) => data[i].success);

      if (successfulSources.length === 0) {
        console.error('错误: 所有订阅源都获取失败');
        process.exit(1);
      }

      // 格式化输出
      let output: string;
      switch (options.format) {
        case 'json':
          output = JSON.stringify(formatAsJSON(successfulSources, successfulData), null, 2);
          break;
        case 'markdown':
          output = formatAsMarkdown(successfulSources, successfulData);
          break;
        case 'brief':
          output = formatAsBriefList(successfulSources, successfulData);
          break;
        case 'text':
        default:
          output = formatAsPlainText(successfulSources, successfulData);
          break;
      }

      // 打印到控制台
      console.log('\n' + output);
      console.log(`\n✓ 成功获取 ${successfulSources.length}/${sources.length} 个订阅源\n`);

      // 保存到文件
      if (options.output && options.save !== false) {
        fs.writeFileSync(options.output, output, 'utf-8');
        console.log(`✓ 已保存到: ${options.output}\n`);
      }

    } catch (error) {
      const err = error as Error;
      console.error('错误:', err.message);
      process.exit(1);
    }
  });

// 列出所有可用的订阅源
program.command('list')
  .description('列出所有可用的订阅源')
  .action(() => {
    console.log('\n可用的订阅源:\n');
    Object.entries(morningPaperSources).forEach(([key, source]) => {
      console.log(`  ${key.padEnd(15)} - ${source.name}`);
      console.log(`                    ${source.description}`);
      console.log(`                    路由: ${source.route}\n`);
    });
    
    console.log('\n可用的预设组合:\n');
    Object.entries(morningPaperPresets).forEach(([key, sourceKeys]) => {
      const names = sourceKeys.map(s => morningPaperSources[s as keyof typeof morningPaperSources]?.name).join(', ');
      console.log(`  ${key.padEnd(15)} - ${names}`);
    });
    console.log('');
  });

program.parse();
