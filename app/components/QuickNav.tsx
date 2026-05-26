"use client";

import { useT } from "../i18n/context";
import { track } from "../lib/track";

export default function QuickNav() {
  const { t } = useT();

  const ITEMS = [
    { href: "#countdown", label: `⏱ ${t("nav.countdown").replace(/^⏱\s*/, "")}` },
    { href: "#map", label: `🗺 ${t("nav.map").replace(/^🗺\s*/, "")}` },
    { href: "#return-prediction", label: `🏡 ${t("nav.returnPrediction").replace(/^🏡\s*/, "")}` },
    { href: "#live-updates", label: `📣 ${t("nav.ocfa").replace(/^📣\s*/, "")}` },
    { href: "#community-reports", label: "👥 Community" },
    { href: "#analysis", label: `🔮 ${t("nav.analysis").replace(/^🔮\s*/, "")}` },
    { href: "#live-video", label: `📺 ${t("nav.liveVideo").replace(/^📺\s*/, "")}` },
    { href: "#shelters", label: `🏠 ${t("nav.shelters").replace(/^🏠\s*/, "")}` },
    { href: "#call", label: `📞 ${t("nav.call").replace(/^📞\s*/, "")}` },
    { href: "#people", label: "👥 People" },
    { href: "#chemistry", label: `❓ ${t("nav.faq").replace(/^❓\s*/, "")}` },
  ];

  return (
    <nav className="quicknav" aria-label="Section navigation">
      <div className="quicknav-scroll">
        {ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="quicknav-item"
            onClick={() => track("nav_click", { section: item.href.slice(1) })}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
