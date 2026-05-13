import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center px-4">
      <PageContainer className="flex flex-col items-center gap-6 text-center">
        <div>
          <h1 className="text-6xl md:text-8xl font-bold text-primary">404</h1>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mt-2">
            페이지를 찾을 수 없습니다
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg">
            요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild>
            <Link href="/">홈으로 돌아가기</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">대시보드로 이동</Link>
          </Button>
        </div>
      </PageContainer>
    </div>
  );
}
