/**
 * 环境配置
 */
export const config = {
  // 是否抑制 RSSHub 的警告信息
  suppressWarnings: process.env.SUPPRESS_WARNINGS === 'true' || false,
  
  // 是否使用缓存
  useCache: process.env.USE_CACHE === 'true' || false,
  
  // 请求延迟（毫秒）
  requestDelay: parseInt(process.env.REQUEST_DELAY || '1000', 10),
  
  // 超时时间（毫秒）
  timeout: parseInt(process.env.TIMEOUT || '30000', 10),
};

// 可选：抑制警告日志
if (config.suppressWarnings) {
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
