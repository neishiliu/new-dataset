'use client';

import { useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

/**
 * RedirectHandler 组件
 * 应用首次加载时从URL的redirect参数获取跳转地址，进入该地址
 */
export default function RedirectHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasRedirected = useRef(false);

  useEffect(() => {
    // 确保只在首次加载时执行一次
    if (hasRedirected.current) {
      return;
    }

    // 从URL参数中获取redirect地址
    const redirectPath = searchParams.get('redirect');

    if (redirectPath) {
      // 标记已执行重定向，避免重复跳转
      hasRedirected.current = true;

      // 解码URL编码的路径
      const decodedPath = decodeURIComponent(redirectPath);

      // 验证路径是否安全（只允许相对路径，防止开放重定向漏洞）
      if (decodedPath.startsWith('/') && !decodedPath.startsWith('//')) {
        // 跳转到指定地址（使用replace避免在历史记录中留下redirect参数）
        router.replace(decodedPath);
      } else {
        console.warn('Invalid redirect path:', decodedPath);
      }
    }
  }, [searchParams, router]);

  // 此组件不渲染任何内容
  return null;
}
