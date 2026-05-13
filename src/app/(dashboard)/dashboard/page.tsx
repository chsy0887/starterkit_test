import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  BarChart3,
  TrendingUp,
  Activity,
} from "lucide-react";

export const metadata = {
  title: "대시보드",
};

// 통계 카드 데이터
const stats = [
  {
    title: "총 방문자",
    value: "12,345",
    change: "+12%",
    icon: Users,
  },
  {
    title: "페이지뷰",
    value: "45,678",
    change: "+8%",
    icon: BarChart3,
  },
  {
    title: "전환율",
    value: "3.24%",
    change: "+2.1%",
    icon: TrendingUp,
  },
  {
    title: "활성 사용자",
    value: "892",
    change: "+5%",
    icon: Activity,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* 제목 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground mt-1">
          서비스 현황을 한 눈에 확인하세요
        </p>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {stat.change} 전월 대비
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 빈 상태 (EmptyState) */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Activity className="size-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground">
            활동 데이터가 없습니다
          </h3>
          <p className="text-sm text-muted-foreground text-center mt-2">
            아직 기록된 활동이 없습니다. 서비스를 사용하면 여기에 표시됩니다.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
