import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

// 마케팅 페이지용 레이아웃 (Header + Footer)
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-full">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
