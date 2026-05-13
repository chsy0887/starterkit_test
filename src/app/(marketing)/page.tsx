import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  Layers,
  Palette,
  Code2,
  Gauge,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PageContainer } from "@/components/layout/page-container";
import { Section } from "@/components/layout/section";

// 기능 카드 데이터
const features = [
  {
    icon: Zap,
    title: "빠른 성능",
    description: "Next.js 16 React Compiler와 최적화된 빌드 성능",
  },
  {
    icon: Palette,
    title: "다크모드 지원",
    description: "next-themes 기반 완벽한 다크모드 구현",
  },
  {
    icon: Layers,
    title: "shadcn/ui radix-nova",
    description: "접근성 높은 40+ UI 컴포넌트 사전 설치",
  },
  {
    icon: Shield,
    title: "TypeScript Strict",
    description: "엄격한 타입 검사로 런타임 오류 사전 방지",
  },
];

// 기술 스택
const techStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "shadcn/ui",
  "Lucide Icons",
  "next-themes",
  "react-hook-form",
  "zod",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero 섹션 */}
      <Section size="lg">
        <PageContainer className="flex flex-col items-center text-center gap-8">
          <Badge variant="secondary" className="gap-1.5 w-fit">
            <Code2 className="size-3" />
            Next.js 16 + React 19 스타터킷
          </Badge>

          <div className="flex flex-col gap-4 max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              모던 웹 개발을{" "}
              <span className="text-primary">빠르게 시작하세요</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Tailwind CSS v4, shadcn/ui, 다크모드가 사전 구성된 프로덕션 레디
              Next.js 스타터킷입니다. 복잡한 설정 없이 지금 바로 개발을 시작하세요.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                대시보드 보기 <ArrowRight className="size-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub에서 보기
              </a>
            </Button>
          </div>
        </PageContainer>
      </Section>

      {/* Features 섹션 */}
      <Section size="lg" className="bg-muted/30">
        <PageContainer className="flex flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              주요 기능
            </h2>
            <p className="mt-3 text-muted-foreground">
              빠른 개발 시작을 위해 필요한 모든 것이 포함되어 있습니다
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="size-8 text-primary mb-2" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* 기술 스택 섹션 */}
      <Section size="md">
        <PageContainer className="flex flex-col items-center gap-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              기술 스택
            </h2>
            <p className="mt-3 text-muted-foreground">
              업계 표준 라이브러리와 도구를 활용합니다
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {techStack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-sm px-3 py-1.5"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </PageContainer>
      </Section>

      {/* CTA 섹션 */}
      <Section size="lg" className="bg-primary/5">
        <PageContainer className="flex flex-col items-center gap-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight max-w-2xl">
            지금 바로 시작하세요
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl">
            이 스타터킷은 프로덕션 환경에서도 바로 사용 가능하도록 설계되었습니다.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard">
              대시보드 탐색하기 <ArrowRight className="size-4 ml-2" />
            </Link>
          </Button>
        </PageContainer>
      </Section>
    </div>
  );
}
