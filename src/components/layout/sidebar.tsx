"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  User,
  Settings,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { dashboardNav } from "@/config/nav";

// 아이콘 맵 (lucide-react)
const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  BarChart3,
  User,
  Settings,
};

// 대시보드 사이드바 내비게이션
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 shrink-0 md:block border-r border-border">
      <nav className="sticky top-14 flex flex-col gap-6 py-6">
        {dashboardNav.map((group) => (
          <div key={group.title} className="flex flex-col gap-1 px-3">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.title}
            </h4>
            {group.items.map((item) => {
              const Icon = item.icon ? iconMap[item.icon] : null;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {Icon && <Icon className="size-4 shrink-0" />}
                  {item.title}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
