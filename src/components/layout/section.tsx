import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "py-12",
  md: "py-16 md:py-20",
  lg: "py-20 md:py-28",
};

// 패딩이 있는 섹션 컴포넌트
export function Section({
  children,
  className,
  size = "md",
}: SectionProps) {
  return (
    <section className={cn(sizeMap[size], className)}>
      {children}
    </section>
  );
}
