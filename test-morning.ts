#!/usr/bin/env node

/**
 * 简单的早报测试脚本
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

import * as RSSHub from 'rsshub';

async function testSingleSource(): Promise<void> {
  console.log('🌅 测试单个订阅源\n');
  
  try {
    // 初始化
    await RSSHub.init({
      CACHE_TYPE: undefined as any,
    });
    
    // 测试联合早报
    console.log('正在获取: 联合早报 - 实时新闻');
    const data = await RSSHub.request('/zaobao/realtime');
    
    console.log('\n✓ 获取成功！');
    console.log('数据类型:', typeof data);
    console.log('数据键:', Object.keys(data));
    
    if (data.title) {
      console.log('\n标题:', data.title);
    }
    
    if (data.item) {
      const items = Array.isArray(data.item) ? data.item : [data.item];
      console.log('\n文章数量:', items.length);
      console.log('\n前 3 篇文章:');
      items.slice(0, 3).forEach((item: any, i: number) => {
        console.log(`\n[${i + 1}] ${item.title || '无标题'}`);
        if (item.link) console.log(`    链接: ${item.link}`);
        if (item.pubDate) console.log(`    时间: ${item.pubDate}`);
        if (item.description) {
          const desc = item.description.replace(/<[^>]*>/g, '').trim().substring(0, 100);
          console.log(`    摘要: ${desc}...`);
        }
      });
    }
    
    console.log('\n✅ 测试完成！');
    
  } catch (error) {
    const err = error as Error;
    console.error('\n❌ 错误:', err.message);
    console.error(err);
  }
}

testSingleSource();
