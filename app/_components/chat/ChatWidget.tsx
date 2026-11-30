"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "react-feather";
import { RemoveScroll } from "react-remove-scroll";

import cn from "classnames";
import { useLocale, useTranslations } from "next-intl";

import { connectChatFrame, type ChatFrameConnection } from "@/utils/chat/host";
import type { Locale, Theme } from "@/utils/chat/protocol";

import { CHAT_ORIGIN, useChat } from "./ChatProvider";

const MOBILE_QUERY = "(max-width: 639px)";

function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isMobile;
}

/**
 * Floating chat button + panel. The iframe is created on first open (not on page load)
 * and then kept mounted, so the conversation survives closing and reopening the panel.
 */
const ChatWidget = () => {
  const t = useTranslations("Chat");
  const locale = useLocale() as Locale;
  const { enabled, isOpen, pendingQuestion, toggle, close, consumePendingQuestion } = useChat();
  const isMobile = useIsMobile();

  const [hasOpened, setHasOpened] = useState(false);
  const [connected, setConnected] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const connectionRef = useRef<ChatFrameConnection | null>(null);

  useEffect(() => {
    if (isOpen) setHasOpened(true);
  }, [isOpen]);

  // Connect to the chat frame once it exists.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!hasOpened || !iframe) return;

    const connection = connectChatFrame(iframe, {
      chatOrigin: CHAT_ORIGIN,
      onConnect: () => setConnected(true),
      onMessage: message => {
        if (message.type === "close") close();
      },
    });
    connectionRef.current = connection;
    return () => {
      connection.dispose();
      connectionRef.current = null;
    };
  }, [hasOpened, close]);

  // Keep the chat's language and theme in sync with the page.
  useEffect(() => {
    if (!hasOpened) return;
    const sendInit = () => connectionRef.current?.send({ type: "init", locale, theme: currentTheme() });
    sendInit();
    const observer = new MutationObserver(sendInit);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [hasOpened, locale]);

  // Deliver a question from an entry point (project card, outro chips).
  useEffect(() => {
    if (!hasOpened || !pendingQuestion) return;
    connectionRef.current?.send({ type: "ask", question: pendingQuestion });
    consumePendingQuestion();
  }, [hasOpened, pendingQuestion, consumePendingQuestion]);

  // Escape closes the panel; focus moves into the chat on open and back to the button on close.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    if (connected) iframeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, connected, close]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !isOpen) fabRef.current?.focus();
    wasOpen.current = isOpen;
  }, [isOpen]);

  if (!enabled) return null;

  return (
    <>
      {hasOpened && (
        <RemoveScroll enabled={isOpen && isMobile} allowPinchZoom>
          <div
            id="chat-panel"
            role="dialog"
            aria-label={t("panel")}
            aria-hidden={!isOpen}
            className={cn(
              "fixed z-50 overflow-hidden bg-background",
              "inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[380px] sm:h-[min(600px,calc(100dvh-8rem))]",
              "sm:rounded-2xl sm:border sm:border-foreground/10 sm:shadow-2xl",
              "transition-[opacity,transform] duration-200",
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none invisible",
            )}
          >
            <iframe
              ref={iframeRef}
              src={CHAT_ORIGIN}
              title={t("panel")}
              className={cn("w-full h-full border-0 transition-opacity", connected ? "opacity-100" : "opacity-0")}
            />
          </div>
        </RemoveScroll>
      )}

      <button
        ref={fabRef}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
        aria-label={isOpen ? t("close") : t("open")}
        title={isOpen ? t("close") : t("open")}
        className={cn(
          "fixed z-50 bottom-6 right-6 w-14 h-14 rounded-full",
          "flex items-center justify-center bg-primary text-white shadow-lg",
          "hover:bg-primary-dark transition-colors",
          isOpen && "hidden sm:flex",
        )}
      >
        {isOpen ? <X className="w-6 h-6" strokeWidth={2} /> : <MessageCircle className="w-6 h-6" strokeWidth={2} />}
      </button>
    </>
  );
};

export default ChatWidget;
