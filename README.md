# Re;Tem — 외국인을 위한 중고거래 플랫폼

Re;Tem은 한국에 거주하는 외국인들을 위한 다국어 중고거래 앱입니다.

## 📱 프로젝트 구조

```
├── retem-app/        # 메인 앱 (React + Vite + TypeScript)
├── retem-admin/      # 관리자 대시보드 (React + Vite + Recharts)
└── README.md
```

## 🌍 지원 언어 (8개)

🇬🇧 English · 🇰🇷 한국어 · 🇯🇵 日本語 · 🇨🇳 中文 · 🇻🇳 Tiếng Việt · 🇹🇭 ไทย · 🇵🇭 Filipino · 🇮🇩 Bahasa Indonesia

## ✨ 주요 기능

- **다국어 UI** — 8개 언어 완전 번역
- **실시간 채팅 번역** — MyMemory API 활용, 자동 번역 ON/OFF
- **상품 등록/검색** — 카테고리, 상태, 정렬 필터
- **신뢰 점수 시스템** — 사용자 인증, 리뷰 기반
- **커뮤니티** — 게시글, 댓글, 세탁기/냉장고 등 생활정보 공유
- **관리자 대시보드** — 7개 차트, 유저/상품/커뮤니티 관리

## 🚀 실행 방법

### 메인 앱
```bash
cd retem-app
npm install
npm run dev
# → http://localhost:5173
```

### 관리자 대시보드
```bash
cd retem-admin
npm install
npm run dev
# → http://localhost:5174
```

## 🔑 테스트 계정

| 역할 | 이메일 | 비밀번호 |
|------|--------|---------|
| 일반 사용자 | sarah@example.com | password123 |
| 관리자 | admin@retem.com | admin123 |

## 🛠 기술 스택

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS + Inline Styles
- **Charts**: Recharts (admin)
- **Translation**: MyMemory API
- **Storage**: localStorage (MVP)
- **Icons**: Lucide React
