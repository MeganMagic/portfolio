// Copied from portfolio-chat (lib/bridge/host.ts). Keep both copies in sync.
import {
  createHandshake,
  isChatToHostMessage,
  isHandshake,
  type ChatToHostMessage,
  type HostToChatMessage,
} from "@/utils/chat/protocol";

type Options = {
  /** 채팅 서비스의 origin (예: https://chat.meganmagic.com) */
  chatOrigin: string;
  onMessage: (message: ChatToHostMessage) => void;
  onConnect?: () => void;
};

export type ChatFrameConnection = {
  send: (message: HostToChatMessage) => void;
  dispose: () => void;
};

/**
 * 호스트(포트폴리오) 쪽에서 채팅 iframe과 연결한다.
 * 포트폴리오 레포에 lib/protocol.ts와 함께 복사해서 사용한다.
 */
export function connectChatFrame(
  iframe: HTMLIFrameElement,
  { chatOrigin, onMessage, onConnect }: Options,
): ChatFrameConnection {
  let port: MessagePort | null = null;
  const pending: HostToChatMessage[] = [];

  const handleWindowMessage = (event: MessageEvent) => {
    if (event.origin !== chatOrigin) return;
    if (event.source !== iframe.contentWindow) return;
    if (!isHandshake(event.data, "ready")) return;

    // iframe이 새로고침되면 ready가 다시 오므로 기존 채널을 닫고 새로 만든다.
    port?.close();
    const channel = new MessageChannel();
    port = channel.port1;
    port.onmessage = portEvent => {
      if (isChatToHostMessage(portEvent.data)) onMessage(portEvent.data);
    };
    iframe.contentWindow?.postMessage(createHandshake("connect"), chatOrigin, [channel.port2]);
    pending.splice(0).forEach(message => port?.postMessage(message));
    onConnect?.();
  };

  window.addEventListener("message", handleWindowMessage);

  return {
    send: message => {
      if (port) port.postMessage(message);
      else pending.push(message);
    },
    dispose: () => {
      window.removeEventListener("message", handleWindowMessage);
      port?.close();
      port = null;
    },
  };
}
