# MVP PRD 작성 메타 프롬프트
# 노션 견적서 → 웹 뷰 + PDF 다운로드 서비스

> **파일 위치**: `docs/prd_RPOMTP.md`
> **작성일**: 2026-05-15
> **기술 스택 기준**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui

---

## 메타 프롬프트 사용법

아래 프롬프트를 Claude(또는 다른 LLM)에 입력하면 완성된 MVP PRD 문서가 생성됩니다.
`[대괄호]` 항목은 실제 값으로 교체하여 사용하세요.

---

## ─── 메타 프롬프트 시작 ───

```
당신은 시니어 프로덕트 매니저이자 Next.js 풀스택 개발 경험을 가진 기술 문서 전문가입니다.
아래 컨텍스트와 기술 스택을 기반으로 MVP PRD 문서를 한국어로 작성해 주세요.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 제품 컨텍스트
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- 제품명: [서비스명 입력 / 예: QuoteView]
- 핵심 기능:
  1. 작성자가 노션(Notion)에 견적서를 작성한다
  2. 시스템이 노션 페이지를 읽어 고유 웹 URL을 생성한다
  3. 클라이언트는 URL로 접속해 견적서를 웹으로 확인한다
  4. 클라이언트는 해당 페이지를 PDF로 다운로드한다
- 기술 스택:
  - 프레임워크: Next.js 16 (App Router), React 19, TypeScript
  - UI: Tailwind CSS v4, shadcn/ui, Radix UI
  - 폼 처리: React Hook Form + Zod
  - 노션 연동: Notion API (공식 SDK)
  - PDF 생성: [Puppeteer / react-pdf / html2canvas+jsPDF 중 선택]
  - 배포: [Vercel / AWS / 기타]
  - 인증: [NextAuth.js / Clerk / 없음(링크 기반)]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## PRD 작성 요구사항
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

다음 10개 섹션을 포함한 PRD를 작성해 주세요.

---

### 1. 문제 정의 (Problem Statement)

다음을 포함하여 작성:
- 노션 견적서 공유 시 발생하는 3가지 핵심 페인포인트
- 기존 대안(이메일 첨부, 노션 공유 링크)의 한계
- 이 제품이 해결하는 "단 하나의 핵심 문제" 한 문장으로 정의

---

### 2. 목표 및 성공 지표 (Goals & Metrics)

| 목표 | 지표 | MVP 목표값 |
|------|------|-----------|
| 클라이언트 접근성 향상 | 링크 클릭 후 로딩 시간 | < 2초 |
| PDF 전환율 | PDF 다운로드 / 링크 열람 비율 | > 60% |
| (추가 지표 작성) | ... | ... |

---

### 3. 사용자 페르소나 & 스토리 (User Stories)

**페르소나 A — 작성자 (Admin)**
- 직업/상황: [예: 프리랜서 디자이너, 5인 에이전시 PM]
- 목표: 견적서를 빠르고 전문적으로 전달하고 싶다
- 사용자 스토리 5개 작성 (형식: "나는 [역할]로서, [목적]을 위해 [기능]을 원한다.")

**페르소나 B — 수신자 (Client)**
- 직업/상황: [예: 스타트업 대표, 중소기업 마케팅 담당자]
- 목표: 견적서를 편하게 확인하고 내부 공유하고 싶다
- 사용자 스토리 4개 작성

---

### 4. 기능 요구사항 (Functional Requirements)

우선순위를 P0 / P1 / P2로 분류하여 작성:

**P0 — MVP 필수 (출시 차단 조건)**

| ID | 기능 | 설명 | 관련 API/컴포넌트 |
|----|------|------|-----------------|
| F-01 | 노션 페이지 연동 | Notion API로 특정 페이지 데이터 읽기 | `GET /api/notion/[pageId]` |
| F-02 | 견적서 웹 렌더링 | 고유 URL에서 견적서 웹 페이지 표시 | `/quote/[token]` 라우트 |
| F-03 | PDF 다운로드 | 렌더링된 견적서를 PDF로 내보내기 | `POST /api/pdf/generate` |
| F-04 | 공유 링크 생성 | 클라이언트 전달용 고유 토큰 URL 생성 | `POST /api/quote/create` |

**P1 — MVP 권장 (출시 후 즉시)**

| ID | 기능 | 설명 |
|----|------|------|
| F-05 | 링크 만료 설정 | 특정 날짜 이후 링크 비활성화 |
| F-06 | 열람 추적 | 최초 열람 시각, 조회수 기록 |
| F-07 | 커스텀 브랜딩 | 로고, 브랜드 컬러 적용 |

**P2 — Post-MVP**

| ID | 기능 |
|----|------|
| F-08 | 클라이언트 승인/거절 버튼 |
| F-09 | 이메일 알림 (열람/승인 시) |
| F-10 | 견적서 버전 히스토리 |

---

### 5. 비기능 요구사항 (Non-Functional Requirements)

다음 항목별로 구체적인 수치 목표와 구현 방식을 서술:
- **성능**: 페이지 로딩(LCP), PDF 생성 응답 시간
- **보안**: 토큰 기반 링크 접근 제어, 노션 API 키 보호 방식
- **확장성**: 동시 접속자 처리, Rate Limiting
- **접근성**: 모바일 반응형 지원 여부, WCAG 2.1 AA 목표
- **SEO**: 견적서 페이지 검색 노출 차단 여부 (robots.txt, noindex)

---

### 6. 기술 아키텍처 (Technical Architecture)

다음 구조로 작성:

**6-1. 시스템 구성도 (텍스트 다이어그램)**
```
[Notion DB] → [Notion API] → [Next.js API Route] → [Web Page /quote/[token]]
                                                  ↓
                                          [PDF Generator]
                                                  ↓
                                          [Download Response]
```

**6-2. 디렉토리 구조 (Next.js App Router 기준)**
```
app/
├── quote/
│   └── [token]/
│       ├── page.tsx          # 견적서 웹 뷰
│       └── download/
│           └── route.ts      # PDF 다운로드 API
├── dashboard/
│   └── page.tsx              # 작성자 관리 화면
api/
├── notion/
│   └── [pageId]/route.ts     # 노션 페이지 조회
├── quote/
│   └── create/route.ts       # 링크 생성
└── pdf/
    └── generate/route.ts     # PDF 생성
components/
├── quote/
│   ├── QuoteView.tsx          # 견적서 렌더링 컴포넌트
│   ├── QuoteHeader.tsx
│   ├── QuoteItemTable.tsx
│   └── QuoteSummary.tsx
```

**6-3. 데이터 모델**
핵심 엔티티 2~3개의 TypeScript interface 형태로 작성:
- `Quote`: 견적서 메타데이터
- `QuoteItem`: 견적 항목
- `QuoteLink`: 공유 링크 및 만료 정보

---

### 7. 사용자 플로우 (User Flow)

**플로우 A — 작성자 플로우**
단계별로 화면 이름과 액션을 기술 (텍스트 순서도 형식)

**플로우 B — 클라이언트 플로우**
단계별로 화면 이름과 액션을 기술 (텍스트 순서도 형식)

---

### 8. 화면 명세 (Screen Specification)

다음 3개 화면에 대해 각각 작성:

**화면 1: 견적서 웹 뷰 `/quote/[token]`** (클라이언트 화면)
- 레이아웃 구성 (헤더, 본문, 푸터 요소 나열)
- 주요 UI 컴포넌트 (shadcn/ui 컴포넌트명 명시)
- PDF 다운로드 버튼 위치 및 동작

**화면 2: 링크 생성 `/dashboard`** (작성자 화면)
- 노션 페이지 URL 입력 폼
- 생성된 링크 목록 테이블
- 링크 복사/만료 설정 UI

**화면 3: 오류/만료 페이지**
- 링크 만료 시 표시 내용
- 잘못된 토큰 접근 시 처리

---

### 9. 제약 사항 및 가정 (Constraints & Assumptions)

다음 항목을 표 형식으로 정리:
- 노션 API Rate Limit (3req/s) 대응 방안
- MVP 개발 기간: [X주] 가정
- 초기 사용자 규모: [월 활성 사용자 XX명] 가정
- 노션 페이지 구조 표준화 여부 (자유 양식 vs 템플릿 고정)
- PDF 스타일링 제약 (CSS print media query vs Headless Chrome)

---

### 10. 미해결 질문 (Open Questions)

다음 형식으로 5개 이상 작성:

| # | 질문 | 담당자 | 결정 기한 | 옵션 A | 옵션 B |
|---|------|--------|----------|--------|--------|
| 1 | PDF 생성 방식 선택 | 개발팀 | [날짜] | Puppeteer (서버 렌더링) | react-pdf (클라이언트) |
| 2 | 링크 인증 방식 | PM | [날짜] | 토큰만으로 접근 허용 | 추가 비밀번호 설정 |
| ... | ... | ... | ... | ... | ... |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 출력 형식 지침
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- 형식: 마크다운 (GitHub Flavored Markdown)
- 언어: 한국어 (기술 용어는 영문 병기, 예: 렌더링(Rendering))
- 코드/타입 예시: TypeScript 기준으로 작성
- 표: 가독성 향상이 필요한 곳에 적극 활용
- 분량: A4 기준 10~14페이지
- 이모지: 섹션 헤더에만 제한적으로 사용
- 완성된 PRD를 지금 바로 작성해 주세요. 질문 없이 최선의 판단으로 빈칸을 채워 주세요.
```

## ─── 메타 프롬프트 끝 ───

---

## 사용 예시

### Claude Code에서 직접 실행하는 경우

위 메타 프롬프트의 `[대괄호]` 항목을 채운 뒤 Claude에게 전달하면
`docs/prd_[서비스명].md` 형태로 완성된 PRD를 받을 수 있습니다.

### 프롬프트 커스터마이징 포인트

| 항목 | 기본값 | 변경 예시 |
|------|--------|----------|
| `[서비스명]` | QuoteView | SendQuote, EstiLink |
| `[PDF 생성 방식]` | Puppeteer | react-pdf, html2canvas |
| `[인증 방식]` | 링크 기반(토큰) | Clerk, NextAuth |
| `[배포 환경]` | Vercel | AWS Amplify, Railway |
| `[MVP 기간]` | 4주 | 2주, 8주 |

---

## 관련 파일

- `CLAUDE.md` → `AGENTS.md` (프로젝트 에이전트 규칙)
- `package.json` (기술 스택: Next.js 16, React 19, shadcn/ui, Zod)
- 생성될 PRD 위치: `docs/prd_[서비스명].md`
