/**
 * 带日志抑制的初始化工具
 * 可选：抑制 RSSHub 的警告信息
 */

/**
 * 日志抑制器
 */
export class LogSuppressor {
  private originalConsoleError: typeof console.error;
  private originalConsoleWarn: typeof console.warn;
  private suppressedPatterns: string[] = [];

  constructor() {
    this.originalConsoleError = console.error;
    this.originalConsoleWarn = console.warn;
  }

  /**
   * 抑制匹配指定模式的日志
   */
  suppress(patterns: string[]): void {
    this.suppressedPatterns = patterns;

    console.error = (...args) => {
      const message = args.join(' ');
      const shouldSuppress = this.suppressedPatterns.some(pattern => 
        message.includes(pattern)
      );

      if (!shouldSuppress) {
        this.originalConsoleError(...args);
      }
    };

    console.warn = (...args) => {
      const message = args.join(' ');
      const shouldSuppress = this.suppressedPatterns.some(pattern => 
        message.includes(pattern)
      );

      if (!shouldSuppress) {
        this.originalConsoleWarn(...args);
      }
    };
  }

  /**
   * 恢复原始日志
   */
  restore(): void {
    console.error = this.originalConsoleError;
    console.warn = this.originalConsoleWarn;
    this.suppressedPatterns = [];
  }
}

/**
 * 使用示例：
 * 
 * import { LogSuppressor } from './log-suppressor.js';
 * import * as RSSHub from 'rsshub';
 * 
 * const suppressor = new LogSuppressor();
 * 
 * // 抑制警告
 * suppressor.suppress(['Cache not available', 'ambiguous argument']);
 * 
 * await RSSHub.init({
 *   CACHE_TYPE: undefined as any,
 * });
 * 
 * // 使用完后恢复
 * suppressor.restore();
 */
