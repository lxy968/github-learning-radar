import { Radar } from "lucide-react";
import type { ReactNode } from "react";
import { MobileExploreNav, SidebarNav } from "@/components/sidebar-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:pl-[224px]">
      <a
        href="#main-content"
        className="focus-ring sr-only z-50 rounded-md bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        跳到主要内容
      </a>
      <aside className="sticky top-0 z-30 border-r border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-[224px]">
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-4 lg:px-5">
          <div aria-hidden="true" className="flex h-9 w-9 items-center justify-center radar-mark rounded-lg">
            <Radar size={22} strokeWidth={1.7} />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950">GitHub 学习雷达</div>
            <div className="hidden whitespace-nowrap font-mono text-[10px] text-slate-500 sm:block">OPEN SOURCE · LAB</div>
          </div>
          <MobileExploreNav />
        </div>
        <SidebarNav />
        <div className="absolute inset-x-0 bottom-0 hidden border-t border-slate-200 px-5 py-4 text-xs text-slate-500 lg:block">
          <span className="font-mono text-[10px] tracking-wider text-slate-400">LEARNING RADAR</span>
          <p className="mt-1 leading-5">发现开源项目 · 动手验证</p>
        </div>
      </aside>
      <main
        id="main-content"
        tabIndex={-1}
        className="radar-workspace min-w-0 pb-[calc(4rem+env(safe-area-inset-bottom))] focus:outline-none lg:pb-0"
      >
        {children}
      </main>
    </div>
  );
}
