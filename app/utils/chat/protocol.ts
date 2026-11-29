// Copied from portfolio-chat (lib/protocol.ts). Keep both copies in sync.
/**
 * 포트폴리오(호스트)와 채팅 iframe 사이의 메시지 약속.
 *
 * 연결 순서
 * 1. chat → host : window.postMessage `ready`           (허용된 부모 origin에만 보냄)
 * 2. host → chat : window.postMessage `connect` + port  (chat origin에만 보냄, MessagePort 전달)
 * 3. 이후 모든 대화는 전달받은 MessagePort로만 주고받음
 *
 * 포트폴리오 레포에는 이 파일과 lib/bridge/host.ts를 복사해서 사용한다.
 */

export const PROTOCOL_CHANNEL = "portfolio-chat";
export const PROTOCOL_VERSION = 1;

export const LOCALES = ["ko", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

/** window.postMessage로 오가는 연결용 메시지 */
export type HandshakeMessage = {
  channel: typeof PROTOCOL_CHANNEL;
  version: typeof PROTOCOL_VERSION;
  type: "ready" | "connect";
};

/** 호스트(포트폴리오) → 채팅 */
export type HostToChatMessage =
  | { type: "init"; locale: Locale; theme: Theme }
  /** 입력창에 질문을 채워 넣는다. 질문 횟수를 아끼기 위해 자동 전송은 하지 않는다. */
  | { type: "ask"; question: string };

/** 채팅 → 호스트(포트폴리오) */
export type ChatToHostMessage = { type: "resize"; height: number } | { type: "close" };

export const MAX_ASK_LENGTH = 500;

export function createHandshake(type: HandshakeMessage["type"]): HandshakeMessage {
  return { channel: PROTOCOL_CHANNEL, version: PROTOCOL_VERSION, type };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isHandshake(data: unknown, type: HandshakeMessage["type"]): data is HandshakeMessage {
  return isRecord(data) && data.channel === PROTOCOL_CHANNEL && data.version === PROTOCOL_VERSION && data.type === type;
}

export function isHostToChatMessage(data: unknown): data is HostToChatMessage {
  if (!isRecord(data)) return false;
  switch (data.type) {
    case "init":
      return (
        LOCALES.includes(data.locale as Locale) &&
        THEMES.includes(data.theme as Theme) &&
        Object.keys(data).length === 3
      );
    case "ask":
      return (
        typeof data.question === "string" &&
        data.question.trim().length > 0 &&
        data.question.length <= MAX_ASK_LENGTH &&
        Object.keys(data).length === 2
      );
    default:
      return false;
  }
}

export function isChatToHostMessage(data: unknown): data is ChatToHostMessage {
  if (!isRecord(data)) return false;
  switch (data.type) {
    case "resize":
      return (
        typeof data.height === "number" &&
        Number.isFinite(data.height) &&
        data.height >= 0 &&
        Object.keys(data).length === 2
      );
    case "close":
      return Object.keys(data).length === 1;
    default:
      return false;
  }
}
