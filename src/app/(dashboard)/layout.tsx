import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";
import { PageContainer } from "@/components/layout/page-container";

// 대시보드 레이아웃 (Header + Sidebar + Footer)
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-full">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <PageContainer className="py-6 flex-1" maxWidth="full">
          <main>{children}</main>
        </PageContainer>
      </div>
      <Footer />
    </div>
  );
}
