import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-primary/30 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-white mb-4">页面不存在</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          您访问的页面可能已被移动、删除或从未存在过。
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-primary text-background font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            返回首页
          </Link>
          <Link
            href="/#projects"
            className="px-6 py-3 bg-white/5 border border-white/20 text-white font-medium rounded-lg hover:border-primary/50 hover:text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            查看项目
          </Link>
        </div>
      </div>
    </main>
  );
}