"use client";

import { MessageCircle } from "react-feather";

import { useTranslations } from "next-intl";

import CTAButton from "@/_components/buttons/CTAButton";

import { useChat } from "./ChatProvider";

const SUGGESTION_KEYS = ["role", "strength", "team"] as const;

/** Outro entry point: a button that opens the chat, plus example questions that prefill it. */
const ChatInvite = () => {
  const t = useTranslations("Chat");
  const { enabled, open } = useChat();

  if (!enabled) return null;

  return (
    <div className="flex flex-col items-center gap-4 mb-10 md:mb-12">
      <CTAButton
        label={t("outroCta")}
        suffix={<MessageCircle className="w-4 h-4" />}
        onClick={() => open()}
        className="mx-auto"
      />
      <p className="text-xs md:text-sm text-foreground/50 text-center">{t("outroHint")}</p>
      <ul className="flex flex-wrap justify-center gap-2 list-none p-0 m-0 indent-0 max-w-xl">
        {SUGGESTION_KEYS.map(key => (
          <li key={key} className="indent-0">
            <button
              type="button"
              onClick={() => open(t(`suggestions.${key}`))}
              className="text-xs md:text-sm px-3 py-1.5 rounded-full border border-foreground/15 text-foreground/70 hover:border-primary hover:text-primary transition-colors"
            >
              {t(`suggestions.${key}`)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatInvite;
