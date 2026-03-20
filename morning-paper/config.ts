/**
 * 早报订阅源配置
 */
import type { SourceConfigs, PresetConfigs } from './types.js';

export const morningPaperSources: SourceConfigs = {
  // 联合早报 - 实时新闻
  zaobao: {
    name: '联合早报 - 实时新闻',
    route: '/zaobao/realtime',
    description: '新加坡联合早报实时新闻'
  },
  
  // 联合早报 - 国际新闻
  zaobaoWorld: {
    name: '联合早报 - 国际新闻',
    route: '/zaobao/realtime/world',
    description: '联合早报国际新闻'
  },
  
  // 虎嗅 - 专栏
  huxiu: {
    name: '虎嗅 - 专栏',
    route: '/huxiu/briefcolumn/1',
    description: '虎嗅网专栏文章'
  },
  
  // 36氪 - 快讯
  kr36: {
    name: '36氪 - 快讯',
    route: '/36kr/news/latest',
    description: '36氪最新快讯'
  },
  
  // 少数派 - 最新文章
  sspai: {
    name: '少数派 - 最新文章',
    route: '/sspai/latest',
    description: '少数派最新文章'
  },
  
  // 虎嗅 - 最新
  huxiuLatest: {
    name: '虎嗅 - 最新',
    route: '/huxiu',
    description: '虎嗅网最新资讯'
  }
};

// 预设的早报组合
export const morningPaperPresets: PresetConfigs = {
  // 全部早报
  all: ['zaobao', 'zaobaoWorld', 'huxiu', 'kr36', 'sspai', 'huxiuLatest'],
  
  // 基础早报（快速浏览）
  basic: ['zaobao', 'kr36', 'huxiu'],
  
  // 国际早报
  international: ['zaobao', 'zaobaoWorld'],
  
  // 科技早报
  tech: ['huxiu', 'kr36', 'sspai'],
  
  // 简要早报
  brief: ['zaobao', 'kr36']
};
