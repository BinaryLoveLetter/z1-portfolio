"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">出错了</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          页面加载时遇到了问题，请尝试刷新页面。
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-primary text-background font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          重新加载
        </button>
      </div>
    </div>
  );
}
