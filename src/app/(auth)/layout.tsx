import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

// 인증 페이지 레이아웃 (중앙 정렬 카드)
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-full">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-sm">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
