// 내비게이션 아이템 타입
export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  icon?: string;
  description?: string;
}

// 내비게이션 그룹 타입
export interface NavGroup {
  title: string;
  items: NavItem[];
}

// 사이트 설정 타입
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
}
