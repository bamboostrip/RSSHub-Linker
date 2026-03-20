/**
 * 早报数据格式化工具
 * 将 RSS 数据格式化为适合 AI 处理的文本或 JSON
 */
import type { SourceConfig, RSSFeed, JSONOutput, FormattedSource } from './types.js';

/**
 * 格式化为纯文本（适合 AI 阅读和总结）
 */
export function formatAsPlainText(sources: SourceConfig[], data: (RSSFeed | null)[]): string {
  let output = '';
  output += `# 早报摘要 - ${new Date().toLocaleString('zh-CN')}\n`;
  output += `${'='.repeat(60)}\n\n`;

  sources.forEach((source, index) => {
    const item = data[index];
    
    // 检查数据是否有效（支持 RSSHub npm 包返回的格式）
    if (!item) {
      output += `## ❌ ${source.name} - 获取失败\n\n`;
      return;
    }

    // RSSHub npm 包直接返回的对象格式
    const feed = item;
    const items = Array.isArray(feed.item) ? feed.item : (feed.item ? [feed.item] : []);
    
    output += `## 📰 ${source.name}\n`;
    output += `${'-'.repeat(40)}\n`;
    
    if (feed.description) {
      output += `简介: ${feed.description}\n`;
    }
    
    output += `更新时间: ${feed.lastBuildDate || feed.updated || '未知'}\n\n`;

    if (items.length === 0) {
      output += `暂无文章\n\n`;
    } else {
      items.slice(0, 20).forEach((article, i) => {
        output += `### [${i + 1}] ${article.title || '无标题'}\n`;
        
        if (article.pubDate) {
          output += `📅 ${article.pubDate}\n`;
        }
        
        if (article.link) {
          output += `🔗 ${article.link}\n`;
        }
        
        // 提取描述
        if (article.description) {
          const desc = article.description
            .replace(/<[^>]*>/g, '') // 移除 HTML 标签
            .replace(/&nbsp;/g, ' ')
            .replace(/&quot;/g, '"')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .trim();
          
          if (desc.length > 200) {
            output += `📝 ${desc.substring(0, 200)}...\n`;
          } else if (desc) {
            output += `📝 ${desc}\n`;
          }
        }
        
        if (article.author) {
          output += `✍️ 作者: ${article.author}\n`;
        }
        
        output += `\n`;
      });
    }
    
    output += `\n`;
  });

  return output;
}

/**
 * 格式化为结构化 JSON（适合程序处理）
 */
export function formatAsJSON(sources: SourceConfig[], data: (RSSFeed | null)[]): JSONOutput {
  const result: JSONOutput = {
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleString('zh-CN'),
    sources: []
  };

  sources.forEach((source, index) => {
    const item = data[index];
    
    if (!item) {
      result.sources.push({
        name: source.name,
        route: source.route,
        status: 'error',
        articleCount: 0,
        articles: [],
        error: '获取失败'
      });
      return;
    }

    // RSSHub npm 包直接返回的对象格式
    const feed = item;
    const items = Array.isArray(feed.item) ? feed.item : (feed.item ? [feed.item] : []);

    const formattedSource: FormattedSource = {
      name: source.name,
      route: source.route,
      status: 'success',
      description: feed.description,
      lastBuildDate: feed.lastBuildDate || feed.updated,
      articleCount: items.length,
      articles: items.slice(0, 20).map(article => ({
        title: article.title || '无标题',
        link: article.link,
        pubDate: article.pubDate,
        author: article.author,
        description: article.description ? article.description.replace(/<[^>]*>/g, '').trim().substring(0, 500) : undefined
      }))
    };
    
    result.sources.push(formattedSource);
  });

  return result;
}

/**
 * 格式化为 Markdown（适合展示）
 */
export function formatAsMarkdown(sources: SourceConfig[], data: (RSSFeed | null)[]): string {
  let output = '';
  output += `# 🌅 早报摘要\n\n`;
  output += `**生成时间**: ${new Date().toLocaleString('zh-CN')}\n\n`;
  output += `---\n\n`;

  let totalArticles = 0;

  sources.forEach((source, index) => {
    const item = data[index];
    if (!item) {
      return;
    }

    // RSSHub npm 包直接返回的对象格式
    const feed = item;
    const items = Array.isArray(feed.item) ? feed.item : (feed.item ? [feed.item] : []);
    
    totalArticles += items.length;

    output += `## 📰 ${source.name}\n\n`;
    
    items.slice(0, 15).forEach((article) => {
      output += `### ${article.title || '无标题'}\n\n`;
      
      if (article.link) {
        output += `[🔗 阅读原文](${article.link})\n\n`;
      }
      
      if (article.description) {
        const desc = article.description
          .replace(/<[^>]*>/g, '')
          .trim()
          .substring(0, 300);
        output += `${desc}...\n\n`;
      }
      
      output += `---\n\n`;
    });
  });

  output += `\n**统计**: 共 ${sources.length} 个来源，${totalArticles} 篇文章\n`;

  return output;
}

/**
 * 格式化为简洁列表（快速浏览）
 */
export function formatAsBriefList(sources: SourceConfig[], data: (RSSFeed | null)[]): string {
  let output = '';
  output += `🌅 早报速览 - ${new Date().toLocaleDateString('zh-CN')}\n`;
  output += `${'='.repeat(60)}\n\n`;

  sources.forEach((source, index) => {
    const item = data[index];
    if (!item) {
      return;
    }

    // RSSHub npm 包直接返回的对象格式
    const feed = item;
    const items = Array.isArray(feed.item) ? feed.item : (feed.item ? [feed.item] : []);

    output += `【${source.name}】\n`;
    
    items.slice(0, 5).forEach((article, i) => {
      output += `  ${i + 1}. ${article.title || '无标题'}\n`;
    });
    
    output += `\n`;
  });

  return output;
}
