'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * RouteChangeNotifier 组件
 * 监听路由变化，在iframe环境中将路由信息传递给父窗口
 */
export default function RouteChangeNotifier() {
  const pathname = usePathname();

  useEffect(() => {
    // 检测是否在iframe环境中
    const isIframe = typeof window !== 'undefined' && window.self !== window.top;

    // 确保在iframe环境中
    if (!isIframe) {
      return;
    }

    // 构建当前路由信息
    const routeInfo = {
      type: 'routeChange',
      payload: {
        pathname,
      }
    };

    // 发送消息给父窗口
    window.parent.postMessage(routeInfo, '*');
  }, [pathname]);

  // 此组件不渲染任何内容
  return null;
}
