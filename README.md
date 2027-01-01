# 서울여대 바이브코딩 실습 — 팀 프로젝트 스타터

AI 웹서비스 MVP를 만들기 위한 Next.js 기반 팀 프로젝트 템플릿입니다. 기본 화면, 공통 UI 컴포넌트, OpenAI API 호출 라우트와 Neon 데이터베이스 연결 유틸리티를 제공합니다.

현재는 스타터 단계이며, 팀의 서비스 아이디어와 개발 규칙은 [AGENTS.md](./AGENTS.md)에 작성합니다.

## 현재 제공하는 기능

- **메인 화면**: 프로젝트 설정과 개발 단계를 안내하는 반응형 페이지, 시스템 설정에 따른 다크 모드
- **공통 UI**: `Card`, `Button` 컴포넌트
- **AI API**: `POST /api/ai`에서 프롬프트를 받아 OpenAI Responses API 호출
- **오류 처리**: API 키 누락, 프롬프트 누락, 외부 API 오류에 대한 JSON 응답
- **DB 유틸리티**: Neon 클라이언트 생성 및 `SELECT 1`을 이용한 연결 확인

AI 입력 화면, 로그인, 데이터 저장 기능과 DB 테이블·마이그레이션은 아직 구현되어 있지 않습니다. 메인 화면은 AI API를 직접 호출하지 않습니다.

## 기술 스택

버전은 현재 `package.json` 선언 기준입니다.

| 구분 | 기술 |
| --- | --- |
| 프레임워크 | Next.js 16.5.1 (App Router) |
| UI | React 19.3.1 |
| 언어 | TypeScript 5 |
| 스타일링 | Tailwind CSS 4.3.3 |
| AI | OpenAI SDK 6.x, Responses API |
| 데이터베이스 | Neon Serverless Postgres |
| 코드 검사 | ESLint 10, Next.js ESLint 설정 |
| 배포 계획 | Vercel |

## 로컬 실행 방법

### 1. 준비하기

Node.js 20.9.0 이상과 npm이 필요합니다. 저장소를 클론하려면 Git도 준비합니다.
기본 안내 화면만 실행할 때는 OpenAI API 키와 DB 연결 문자열이 없어도 됩니다.

### 2. 저장소 내려받기

아래 명령으로 저장소를 내려받습니다. 비공개 저장소이므로 접근 권한이 있는 GitHub 계정이 필요합니다. 이미 프로젝트를 열었다면 이 단계는 건너뜁니다.

```bash
git clone https://github.com/tommykim/swu_vibe_starter_codex.git swu-vibe-starter
cd swu-vibe-starter
```

### 3. 의존성 설치

프로젝트 루트(`package.json`이 있는 폴더)에서 실행합니다.

```bash
npm ci
```

새 패키지를 추가하거나 의존성을 변경할 때는 `npm install`을 사용합니다.

### 4. 환경변수 설정

`.env.example`을 복사해 `.env.local`을 만듭니다. 이미 `.env.local`이 있다면 기존 파일을 수정합니다.

**Windows PowerShell**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux**

```bash
cp .env.example .env.local
```

복사한 파일에 필요한 값을 입력합니다.

```dotenv
OPENAI_API_KEY=
DATABASE_URL=
```

| 변수 | 용도 | 필요한 시점 |
| --- | --- | --- |
| `OPENAI_API_KEY` | 서버에서 OpenAI API 인증에 사용 | `/api/ai` 호출 시 |
| `DATABASE_URL` | Neon Postgres 연결 문자열 | DB 유틸리티 사용 시 |

환경변수를 변경한 뒤에는 개발 서버를 재시작합니다. API 키는 코드에 직접 작성하지 않으며, `.env.local`은 Git에 커밋하지 않습니다. 현재 `.gitignore`는 `.env.example`을 제외한 `.env*` 파일과 `node_modules`를 제외합니다.

### 5. 개발 서버 시작

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다. 터미널에 다른 포트가 표시되면 해당 주소로 접속합니다. 서버 종료는 `Ctrl+C`입니다.

## 실행 명령어

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 생성 |
| `npm run start` | 빌드된 프로덕션 서버 실행 |
| `npm run lint` | ESLint로 코드 검사 |

프로덕션 모드로 확인하려면 빌드를 먼저 실행합니다.

```bash
npm run build
npm run start
```

현재 별도의 테스트 실행 스크립트는 등록되어 있지 않습니다.

## AI API 사용 방법

`POST /api/ai`에 JSON 요청을 보냅니다. 현재 [app/api/ai/route.ts](./app/api/ai/route.ts)에 설정된 모델은 `gpt-5-codex`입니다. 실제 호출에는 해당 모델을 사용할 수 있는 API 키가 필요합니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `prompt` | string | 필수. AI에 전달할 프롬프트 |
| `maxTokens` | number | 선택. 최대 출력 토큰 수, 기본값 `1024` |

개발 서버가 실행 중인 상태에서 별도의 PowerShell 터미널로 호출할 수 있습니다. 이 명령은 실제 OpenAI API 요청을 보냅니다.

```powershell
$body = @{
  prompt = "Write a TypeScript function that adds two numbers."
  maxTokens = 256
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/ai" -Method Post -ContentType "application/json" -Body $body
```

성공 응답 예시입니다. 응답 내용과 사용량은 요청마다 달라지며, 사용량 정보가 없으면 `usage`는 `null`입니다.

```json
{
  "success": true,
  "response": "생성된 응답 텍스트",
  "usage": {
    "input_tokens": 20,
    "output_tokens": 50
  }
}
```

| 상황 | HTTP 상태 | 오류 코드 |
| --- | --- | --- |
| API 키 미설정 | 500 | `MISSING_API_KEY` |
| `prompt` 누락, 빈 문자열 또는 문자열이 아닌 값 | 400 | `INVALID_REQUEST` |
| OpenAI API 오류 | API가 반환한 상태 또는 500 | 상태 코드 문자열 또는 `API_ERROR` |
| 그 외 서버 오류 | 500 | `INTERNAL_ERROR` |

API 키 검사가 먼저 실행되므로 키가 없으면 프롬프트 검증보다 `MISSING_API_KEY` 응답이 우선합니다.

## 데이터베이스 연결

[lib/db.ts](./lib/db.ts)는 다음 함수를 제공합니다.

- `getDb()`: 처음 호출할 때 Neon 클라이언트를 생성합니다. `DATABASE_URL`이 없으면 `null`을 반환합니다.
- `checkConnection()`: `SELECT 1`로 연결을 확인하고 `{ connected, error? }`를 반환합니다.

DB 기능을 추가할 때 서버 코드에서 호출합니다. 연결 문자열 설정만으로 테이블이 생성되지는 않으므로, 서비스에 필요한 스키마와 데이터 처리 기능은 별도로 구현해야 합니다.

## 폴더 구조

```text
swu-vibe-starter/
├── app/
│   ├── api/ai/route.ts   # AI API 라우트
│   ├── globals.css      # 전역 스타일과 Tailwind 설정
│   ├── layout.tsx       # 공통 레이아웃 및 메타데이터
│   └── page.tsx         # 메인 안내 화면
├── components/
│   ├── Button.tsx       # 공통 버튼
│   ├── Card.tsx         # 공통 카드
│   └── index.ts         # 컴포넌트 내보내기
├── lib/db.ts            # Neon 연결 유틸리티
├── public/              # 이미지 등 정적 파일
├── .env.example         # 환경변수 템플릿
├── AGENTS.md            # 프로젝트 소개와 팀 개발 규칙
├── eslint.config.mjs    # ESLint 설정
├── next.config.ts       # Next.js 설정
├── package.json         # 의존성 및 실행 스크립트
└── tsconfig.json        # TypeScript 설정
```

## 팀 개발 안내

1. `AGENTS.md`에 서비스 소개, 팀 컬러, 폰트, 코드 리뷰 규칙을 작성합니다.
2. `app/`에 서비스 페이지와 API 라우트를 추가합니다.
3. 공통 UI는 `components/`, 유틸리티와 DB 관련 코드는 `lib/`에 작성합니다.
4. 각 팀원은 자신의 GitHub 계정으로 커밋합니다.
5. 변경 후 `npm run lint`와 `npm run build`로 확인합니다.

수업의 진행 목표는 Week 4 기본 설정, Week 5 화면 구성, Week 6 DB·로그인, Week 7 AI 연동·오류 처리, Week 8 Vercel 배포 준비입니다. 이는 현재 구현 완료 목록과는 별개입니다.

## 자주 발생하는 문제

- **`MISSING_API_KEY`**: 프로젝트 루트의 `.env.local`에 `OPENAI_API_KEY`를 설정하고 서버를 재시작합니다.
- **AI 호출 실패**: 응답의 `message`와 서버 터미널 로그를 확인하고, API 키와 설정된 모델의 접근 권한을 확인합니다.
- **DB 연결 실패**: `DATABASE_URL`을 확인하고 `checkConnection()`의 오류 내용을 확인합니다.
- **`npm run start` 실행 실패**: 먼저 `npm run build`가 성공했는지 확인합니다.
- **폰트 다운로드 관련 빌드 오류**: 레이아웃에서 `next/font/google`을 사용하므로 Google 폰트에 접근할 수 있는 네트워크 환경인지 확인합니다.
