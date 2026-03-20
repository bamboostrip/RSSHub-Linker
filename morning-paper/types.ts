/**
 * 早报工具类型定义
 */

/**
 * 订阅源配置
 */
export interface SourceConfig {
  name: string;
  route: string;
  description: string;
}

/**
 * 订阅源索引签名
 */
export type SourceConfigs = Record<string, SourceConfig>;

/**
 * 预设组合
 */
export interface PresetConfigs {
  [key: string]: string[];
}

/**
 * RSS 文章项
 */
export interface RSSItem {
  title?: string;
  link?: string;
  pubDate?: string;
  author?: string;
  description?: string;
  enclosure?: {
    url?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

/**
 * RSS 订阅数据（RSSHub npm 包格式）
 */
export interface RSSFeed {
  title?: string;
  link?: string;
  description?: string;
  lastBuildDate?: string;
  updated?: string;
  ttl?: string;
  atomlink?: string;
  image?: {
    url?: string;
    title?: string;
    link?: string;
    [key: string]: any;
  };
  item?: RSSItem | RSSItem[];
  [key: string]: any;
}

/**
 * 获取结果
 */
export interface FetchResult {
  success: boolean;
  data?: RSSFeed;
  error?: Error;
}

/**
 * 格式化后的文章
 */
export interface FormattedArticle {
  title: string;
  link?: string;
  pubDate?: string;
  author?: string;
  description?: string;
}

/**
 * 格式化后的订阅源
 */
export interface FormattedSource {
  name: string;
  route: string;
  status: 'success' | 'error';
  description?: string;
  lastBuildDate?: string;
  articleCount: number;
  articles: FormattedArticle[];
  error?: string;
}

/**
 * JSON 输出格式
 */
export interface JSONOutput {
  timestamp: string;
  date: string;
  sources: FormattedSource[];
}

/**
 * 输出格式类型
 */
export type OutputFormat = 'text' | 'json' | 'markdown' | 'brief';
