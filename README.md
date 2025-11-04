# 🐾 픽셀 유기동물 보호소 — Next.js + SQLite + Prisma (확장 버전)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 설치
```bash
cp .env.example .env
npm i
npx prisma migrate dev -n init
npm run db:seed
npm run dev
```

> 관리자 페이지를 보려면 `.env` 또는 `.env.local`에 `ADMIN_SECRET` 또는 `NEXT_PUBLIC_ADMIN_SECRET` 값을 설정하고, 브라우저 요청 헤더에 동일값을 보냅니다. (예시: 클라이언트에서는 `NEXT_PUBLIC_ADMIN_SECRET`이 사용됩니다.)

## Getting Started
First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.


## 주요 페이지
- `/` 보호동물 카드 목록 (검색, Senior 배지, 스켈레톤 스타일)
- `/adopt?petId=...&petName=...` 입양 신청 폼
- `/admin/adoptions` 신청 관리(상태 필터, 승인/거절)

## API
- `GET /api/pets` 목록
- `GET /api/pets/:id` 상세
- `POST /api/adoptions` 신청 생성
- `GET /api/adoptions?status=` (관리자)
- `GET /api/adoptions/:id` (관리자)
- `PATCH /api/adoptions/:id` (관리자)

## Learn More
To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## 확장 요소
- 상태 배지, Senior 표시
- 상태 필터, 검색
- 카드/테이블 기본 스켈레톤 스타일
- 승인 시 동일 펫의 다른 신청 자동 거절

## 주의
- 실제 배포 시 인증/권한(OAuth), 레이트리밋, 입력 밸리데이션(Zod), 로깅 등을 강화하세요.