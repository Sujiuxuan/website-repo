'use client';

import { useTheme as useThemeContext } from '@/lib/theme';

/**
 * 主题 Hook 封装，提供更简洁的 API
 */
export function useTheme() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useThemeContext();

  return {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
    isDark: resolvedTheme === 'dark',
    isLight: resolvedTheme === 'light',
    isSystem: theme === 'system',
  };
}

/**
 * 用于在服务端组件中获取主题（通过 cookie 或 headers）
 * 注意：App Router 中服务端组件无法直接访问 localStorage
 */
export function getServerTheme(): 'light' | 'dark' | 'system' {
  // 在服务端无法访问 localStorage，默认返回 system
  // 实际主题会在客户端 hydration 后确定
  return 'system';
}