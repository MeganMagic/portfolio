import { useLocale, useTranslations } from "next-intl";

import SlideUpInView from "@/_components/SlideUpInView";
import intros from "@/data/intros";
import type { Locale } from "@/i18n/routing";

export default function IntroSection() {
  const t = useTranslations("Intro");
  const locale = useLocale() as Locale;

  return (
    <section id="intro" className="w-full">
      <SlideUpInView>
        <p className="section-eyebrow">{t("eyebrow")}</p>
        <h2 className="section-title !mb-4 md:!mb-5">{t("title")}</h2>
        <p className="max-w-[720px] mx-auto text-center text-sm md:text-base font-normal leading-relaxed text-foreground/65 break-keep">
          {t.rich("description", { br: () => <br className="hidden md:block" /> })}
        </p>

        <ul className="mt-10 md:mt-14 p-0 list-none grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 w-full max-w-[768px] mx-auto">
          {intros[locale].map(({ id, value, label, context }) => (
            <li
              key={`intro-highlight-${id}`}
              className="indent-0 flex flex-col gap-1 px-5 py-5 md:py-6 rounded-xl border border-foreground/10 bg-foreground/[0.02] dark:bg-light/[0.03]"
            >
              <p className="text-2xl md:text-3xl font-bold text-primary tabular-nums whitespace-nowrap">{value}</p>
              <p className="text-sm md:text-base font-semibold text-foreground break-keep">{label}</p>
              <p className="text-xs font-normal text-foreground/45 break-keep">{context}</p>
            </li>
          ))}
        </ul>
      </SlideUpInView>
    </section>
  );
}
