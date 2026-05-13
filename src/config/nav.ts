import type { NavItem, NavGroup } from "@/types";

// 헤더 내비게이션
export const mainNav: NavItem[] = [
  {
    title: "홈",
    href: "/",
  },
  {
    title: "기능",
    href: "/#features",
  },
  {
    title: "대시보드",
    href: "/dashboard",
  },
  {
    title: "문서",
    href: "/docs",
    external: true,
  },
];

// 대시보드 사이드바 내비게이션
export const dashboardNav: NavGroup[] = [
  {
    title: "개요",
    items: [
      {
        title: "대시보드",
        href: "/dashboard",
        icon: "LayoutDashboard",
      },
      {
        title: "분석",
        href: "/dashboard/analytics",
        icon: "BarChart3",
      },
    ],
  },
  {
    title: "설정",
    items: [
      {
        title: "프로필",
        href: "/dashboard/profile",
        icon: "User",
      },
      {
        title: "설정",
        href: "/dashboard/settings",
        icon: "Settings",
      },
    ],
  },
];
