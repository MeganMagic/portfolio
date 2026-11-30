"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Origin of the portfolio-chat service (e.g. https://chat.meganmagic.com).
// When unset, every chat entry point renders nothing, so the site works without the service.
export const CHAT_ORIGIN = process.env.NEXT_PUBLIC_CHAT_ORIGIN?.replace(/\/+$/, "") ?? "";

type ChatContextValue = {
  enabled: boolean;
  isOpen: boolean;
  /** Question to prefill in the chat input, consumed once the chat frame is connected. */
  pendingQuestion: string | null;
  open: (question?: string) => void;
  close: () => void;
  toggle: () => void;
  consumePendingQuestion: () => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  const open = useCallback((question?: string) => {
    if (question) setPendingQuestion(question);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);
  const consumePendingQuestion = useCallback(() => setPendingQuestion(null), []);

  const value = useMemo(
    () => ({
      enabled: CHAT_ORIGIN.length > 0,
      isOpen,
      pendingQuestion,
      open,
      close,
      toggle,
      consumePendingQuestion,
    }),
    [isOpen, pendingQuestion, open, close, toggle, consumePendingQuestion],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) throw new Error("useChat must be used within ChatProvider");
  return context;
}
