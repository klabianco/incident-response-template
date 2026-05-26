"use client";

import { INCIDENT, ZONE } from "../data";
import { useT } from "../i18n/context";

export default function ZoneSection() {
  const { t } = useT();
  return (
    <section id="zone">
      <h2>{t("zone.title")}</h2>
      <div>
        {t("zone.northSouth")}: <strong>{ZONE.south} → {ZONE.north}</strong>
      </div>
      <div>
        {t("zone.eastWest")}: <strong>{ZONE.west} → {ZONE.east}</strong>
      </div>
      <div style={{ marginTop: 6 }}>
        {t("zone.citiesLabel")}: {INCIDENT.citiesAffected.join(", ")}.
      </div>
    </section>
  );
}
