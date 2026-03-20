/**
 * RSSHub 客户端主入口
 * 提供简单的 API 来调用 RSSHub 获取订阅信息
 */
import axios, { type AxiosRequestConfig } from 'axios';
import { parseString } from 'xml2js';
import type { RSS, RSSChannel, RequestParams } from './types.js';

export class RSSHubClient {
  private baseUrl: string;

  constructor(baseUrl: string = 'https://rsshub.app') {
    this.baseUrl = baseUrl;
  }

  /**
   * 获取 RSS 订阅内容（原始 XML）
   * @param path - RSSHub 路由路径
   * @param params - 查询参数
   * @returns XML 格式的 RSS 内容
   */
  async getRSS(path: string, params: RequestParams = {}): Promise<string> {
    try {
      const url = new URL(path, this.baseUrl);
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
      
      console.log(`正在获取: ${url.toString()}`);
      
      const config: AxiosRequestConfig = {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/rss+xml, application/xml, text/xml, */*',
          'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive'
        },
        timeout: 10000
      };
      
      const response = await axios.get(url.toString(), config);
      
      return response.data;
    } catch (error) {
      const err = error as Error;
      throw new Error(`获取 RSS 失败: ${err.message}`);
    }
  }

  /**
   * 获取并解析 RSS 订阅内容
   * @param path - RSSHub 路由路径
   * @param params - 查询参数
   * @returns 解析后的 JSON 对象
   */
  async getRSSParsed(path: string, params: RequestParams = {}): Promise<RSS> {
    try {
      const xml = await this.getRSS(path, params);
      return await this.parseXML(xml);
    } catch (error) {
      throw error;
    }
  }

  /**
   * 解析 XML 格式的 RSS 内容
   * @param xml - XML 字符串
   * @returns 解析后的对象
   */
  parseXML(xml: string): Promise<RSS> {
    return new Promise((resolve, reject) => {
      parseString(xml, { 
        explicitArray: false, 
        mergeAttrs: true,
        trim: true
      }, (err, result) => {
        if (err) {
          reject(new Error(`XML 解析失败: ${err.message}`));
        } else {
          resolve(result as RSS);
        }
      });
    });
  }

  /**
   * 格式化显示 RSS 订阅信息
   * @param data - 解析后的 RSS 数据
   */
  formatRSS(data: RSS): void {
    const rss = data.rss;
    if (!rss || !rss.channel) {
      console.log('无效的 RSS 数据');
      return;
    }

    const channel = rss.channel as RSSChannel;

    console.log('\n==================== RSS 订阅信息 ====================');
    console.log(`标题: ${channel.title || '无标题'}`);
    console.log(`链接: ${channel.link || '无链接'}`);
    console.log(`描述: ${channel.description || '无描述'}`);
    
    if (channel.image) {
      console.log(`图标: ${channel.image.url || channel.image.link || '无'}`);
    }
    
    console.log(`更新时间: ${channel.lastBuildDate || channel.pubDate || '未知'}`);
    
    if (channel.item) {
      const items = Array.isArray(channel.item) ? channel.item : [channel.item];
      console.log(`\n文章数量: ${items.length}`);
      console.log('\n-------------------- 最新文章 --------------------');
      
      items.slice(0, 10).forEach((item, index) => {
        console.log(`\n[${index + 1}] ${item.title || '无标题'}`);
        console.log(`    链接: ${item.link || '无链接'}`);
        console.log(`    发布: ${item.pubDate || '未知'}`);
        if (item.description) {
          const desc = item.description.replace(/<[^>]*>/g, '').substring(0, 100);
          console.log(`    摘要: ${desc}...`);
        }
      });
    }
    
    console.log('\n====================================================\n');
  }

  /**
   * 获取订阅并显示
   * @param path - RSSHub 路由路径
   * @param params - 查询参数
   */
  async fetchAndDisplay(path: string, params: RequestParams = {}): Promise<RSS> {
    try {
      const data = await this.getRSSParsed(path, params);
      this.formatRSS(data);
      return data;
    } catch (error) {
      const err = error as Error;
      console.error('错误:', err.message);
      throw error;
    }
  }
}

export default RSSHubClient;
