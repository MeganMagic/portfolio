// Static portfolio data — hand-maintained.
// Intro highlights: one concrete, shipped result per tile. Details live in the Project section.

import type { Locale } from "@/i18n/routing";

import type { Intro } from "./types";

const intros: Record<Locale, Intro[]> = {
  ko: [
    {
      id: 1,
      value: "71%↓",
      label: "중복 API 요청 감소",
      context: "21초 걸리던 사이드 내비게이션 로딩 개선",
    },
    {
      id: 2,
      value: "25.6%↑",
      label: "검색 유입 트래픽 증가",
      context: "공식 블로그 구축 · SEO, 8개월",
    },
    {
      id: 3,
      value: "MFE",
      label: "공유 앱 구조 설계",
      context: "여러 서비스가 함께 쓰는 Module Federation 앱",
    },
  ],
  en: [
    {
      id: 1,
      value: "−71%",
      label: "Redundant API requests",
      context: "Fixed a side navigation that took 21s to load",
    },
    {
      id: 2,
      value: "+25.6%",
      label: "Organic search traffic",
      context: "Built the company blog and owned SEO, over 8 months",
    },
    {
      id: 3,
      value: "MFE",
      label: "Shared app used across services",
      context: "Runtime integration with Module Federation",
    },
  ],
};

export default intros;
