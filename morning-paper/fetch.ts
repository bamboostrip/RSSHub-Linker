/**
 * 早报数据获取器
 * 使用 RSSHub npm 包本地生成数据
 */
import * as RSSHub from 'rsshub';
import type { SourceConfig, FetchResult, RSSFeed } from './types.js';

// 初始化 RSSHub
let rsshubInitialized = false;

async function ensureInitialized(): Promise<void> {
  if (!rsshubInitialized) {
    try {
      await RSSHub.init({
        CACHE_TYPE: undefined as any, // 禁用缓存，总是获取最新数据
      });
      rsshubInitialized = true;
    } catch (error) {
      const err = error as Error;
      console.warn('RSSHub 初始化警告:', err.message);
      // 继续执行，即使初始化失败
    }
  }
}

/**
 * 获取单个订阅源
 */
export async function fetchSource(source: SourceConfig): Promise<FetchResult> {
  try {
    console.log(`正在获取: ${source.name}...`);
    
    await ensureInitialized();
    
    const data = await RSSHub.request(source.route) as RSSFeed;
    
    console.log(`✓ ${source.name} - 成功`);
    return { success: true, data };
  } catch (error) {
    const err = error as Error;
    console.error(`✗ ${source.name} - 失败: ${err.message}`);
    return { success: false, error: err };
  }
}

/**
 * 获取多个订阅源
 */
export async function fetchMorningPapers(sources: SourceConfig[]): Promise<FetchResult[]> {
  const results: FetchResult[] = [];
  
  for (const source of sources) {
    const result = await fetchSource(source);
    results.push(result);
    
    // 添加延迟避免请求过快
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  return results;
}

/**
 * 获取预设的早报组合
 */
export async function fetchPreset(
  presetName: string,
  config: { morningPaperPresets: Record<string, string[]>; morningPaperSources: Record<string, SourceConfig> }
): Promise<FetchResult[]> {
  const sources = config.morningPaperPresets[presetName];
  if (!sources) {
    throw new Error(`预设 "${presetName}" 不存在`);
  }
  
  const sourceConfigs = sources.map(key => config.morningPaperSources[key]).filter((s): s is SourceConfig => s !== undefined);
  return await fetchMorningPapers(sourceConfigs);
}
