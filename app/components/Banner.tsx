"use client";

import { HOTLINES } from "../data";
import { useT } from "../i18n/context";

export default function Banner() {
  const { t, locale } = useT();

  // The sub-string has two link placeholders; render as two halves around them.
  // Keeping the link UX (tel + http) consistent across languages.
  const ocPhone = HOTLINES.ocPublicInfo.number;
  const url = HOTLINES.officialUpdatesUrl;
  const urlLabel = url.replace(/^https?:\/\//, "");

  // Per-locale templated sub. Falls back to English structure if a translation
  // omits placeholders.
  const subTemplates: Record<string, [string, string, string]> = {
    en: ["For current orders, call ", " or visit ", ". News feed below auto-refreshes from public sources every 60 seconds."],
    vi: ["Để biết lệnh hiện tại, gọi ", " hoặc truy cập ", ". Nguồn tin tức bên dưới tự động làm mới từ các nguồn công cộng mỗi 60 giây."],
    es: ["Para órdenes actuales, llame al ", " o visite ", ". El feed de noticias a continuación se actualiza automáticamente de fuentes públicas cada 60 segundos."],
  };
  const [pre, mid, post] = subTemplates[locale] ?? subTemplates.en;

  return (
    <div className="banner">
      {t("banner.title")}
      <div className="sub">
        {pre}
        <a href={`tel:${ocPhone}`}>{ocPhone}</a>
        {mid}
        <a href={url}>{urlLabel}</a>
        {post}
      </div>
    </div>
  );
}
