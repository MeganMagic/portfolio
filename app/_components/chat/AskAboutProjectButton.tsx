"use client";

import { MessageCircle } from "react-feather";

import { useTranslations } from "next-intl";

import { useChat } from "./ChatProvider";

/** Project card entry point: opens the chat with a question about this project prefilled. */
const AskAboutProjectButton = ({ title }: { title: string }) => {
  const t = useTranslations("Chat");
  const { enabled, open } = useChat();

  if (!enabled) return null;

  return (
    <button
      type="button"
      onClick={() => open(t("projectQuestion", { title }))}
      className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
    >
      <MessageCircle className="w-3.5 h-3.5" strokeWidth={2} />
      {t("askAboutProject")}
    </button>
  );
};

export default AskAboutProjectButton;
