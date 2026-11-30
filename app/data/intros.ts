// Static portfolio data — hand-maintained.
// Intro highlights: one concrete, verifiable result per tile. Details live in the Project section.

import type { Locale } from "@/i18n/routing";

import type { Intro } from "./types";

const intros: Record<Locale, Intro[]> = {
  ko: [
    {
      id: 1,
      value: "71%↓",
      label: "중복 API 요청 감소",
      context: "사이드 내비게이션 개편 · 엘리스",
    },
    {
      id: 2,
      value: "MFE",
      label: "공유 앱 구조 설계",
      context: "Module Federation 기반 · 비상교육",
    },
    {
      id: 3,
      value: "v5 → v9",
      label: "디자인 시스템 마이그레이션",
      context: "MUI 래핑 · 단일 진입점 통합 · 엘리스",
    },
  ],
  en: [
    {
      id: 1,
      value: "−71%",
      label: "Redundant API requests",
      context: "Side navigation rebuild · Elice",
    },
    {
      id: 2,
      value: "MFE",
      label: "Shared app architecture",
      context: "Module Federation · Visang Education",
    },
    {
      id: 3,
      value: "v5 → v9",
      label: "Design system migration",
      context: "Wrapped MUI · single entry point · Elice",
    },
  ],
};

export default intros;
