# 송진경 포트폴리오
> [meganmagic.com](https://www.meganmagic.com)

## AI 채팅 (portfolio-chat)

우측 하단 FAB, 프로젝트 카드의 "이 프로젝트에 대해 물어보기", Outro의 질문 예시가
[portfolio-chat](https://github.com/MeganMagic/portfolio-chat) 서비스를 iframe으로 띄웁니다.

`NEXT_PUBLIC_CHAT_ORIGIN`이 없으면 채팅 UI는 렌더링되지 않습니다. 빌드할 때 값이 들어가므로 바꾸면 다시 빌드해야 합니다.

```bash
# .env.local — 로컬에서 portfolio-chat(3216)과 함께 띄울 때
NEXT_PUBLIC_CHAT_ORIGIN=http://localhost:3216
```

iframe 통신 코드(`app/utils/chat/`)는 portfolio-chat의 `lib/protocol.ts`, `lib/bridge/host.ts`를 복사한 것이므로 두 레포를 함께 수정해야 합니다.
