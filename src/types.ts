/**
 * RSSHub 客户端类型定义
 */

/**
 * RSS 频道
 */
export interface RSSChannel {
  title?: string;
  link?: string;
  description?: string;
  language?: string;
  lastBuildDate?: string;
  pubDate?: string;
  ttl?: string;
  image?: {
    url?: string;
    title?: string;
    link?: string;
    width?: number;
    height?: number;
  };
  item?: RSSItem | RSSItem[];
  [key: string]: any;
}

/**
 * RSS 文章项
 */
export interface RSSItem {
  title?: string;
  link?: string;
  description?: string;
  author?: string;
  categories?: string[];
  comments?: string;
  guid?: string;
  pubDate?: string;
  source?: string;
  enclosure?: {
    url?: string;
    length?: number;
    type?: string;
  };
  [key: string]: any;
}

/**
 * RSS 订阅根对象
 */
export interface RSS {
  rss?: {
    channel?: RSSChannel;
    [key: string]: any;
  };
  [key: string]: any;
}

/**
 * HTTP 请求参数
 */
export interface RequestParams {
  [key: string]: string | number | boolean;
}
