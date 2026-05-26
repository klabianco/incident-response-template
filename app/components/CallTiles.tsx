"use client";

import { HOTLINES } from "../data";
import { useT } from "../i18n/context";
import { track } from "../lib/track";

export default function CallTiles() {
  const { t } = useT();
  const onTap = (key: string) => () => track("call_tap", { number: key });

  return (
    <section id="call">
      <h2>{t("call.title")}</h2>
      <div className="grid">
        <a
          className="tile"
          href={`tel:${HOTLINES.ggEmergency.number}`}
          onClick={onTap("gg_emergency")}
        >
          <div className="lbl">{t("call.gardenGroveLabel")}</div>
          <div className="num">{HOTLINES.ggEmergency.number}</div>
        </a>
        <a
          className="tile"
          href={`tel:${HOTLINES.ocPublicInfo.number}`}
          onClick={onTap("oc_public_info")}
        >
          <div className="lbl">{t("call.ocPublicInfoLabel")}</div>
          <div className="num">{HOTLINES.ocPublicInfo.number}</div>
        </a>
        <a
          className="tile"
          href={`tel:${HOTLINES.emergency911.number}`}
          onClick={onTap("911")}
        >
          <div className="lbl">{t("call.emergency911Label")}</div>
          <div className="num">{HOTLINES.emergency911.number}</div>
        </a>
        <a
          className="tile"
          href={HOTLINES.officialUpdatesUrl}
          onClick={onTap("official_updates")}
        >
          <div className="lbl">{t("call.officialUpdatesLabel")}</div>
          <div className="num">
            {HOTLINES.officialUpdatesUrl.replace(/^https?:\/\//, "")}
          </div>
        </a>
        <a
          className="tile"
          href={HOTLINES.ocSheriffUrl}
          target="_blank"
          rel="noreferrer"
          onClick={onTap("oc_sheriff")}
        >
          <div className="lbl">{t("call.ocSheriffLabel")}</div>
          <div className="num">ocsheriff.gov</div>
        </a>
        <a
          className="tile"
          href={HOTLINES.ocCountyEmergencyUrl}
          target="_blank"
          rel="noreferrer"
          onClick={onTap("oc_county")}
        >
          <div className="lbl">{t("call.ocCountyLabel")}</div>
          <div className="num">ocgov.com/Emergency</div>
        </a>
      </div>
    </section>
  );
}
