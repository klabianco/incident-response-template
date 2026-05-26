"use client";

import { INCIDENT } from "../data";
import { useT } from "../i18n/context";

export default function StatusSection() {
  const { t } = useT();
  return (
    <section id="status">
      <h2>{t("status.title")}</h2>
      <div className="row">
        <span className="kv">{t("status.chemicalLabel")}</span>
        <span>{t("status.chemicalValue")}</span>
      </div>
      <div className="row">
        <span className="kv">{t("status.volumeLabel")}</span>
        <span>{t("status.volumeValue", { n: INCIDENT.tankGallons.toLocaleString() })}</span>
      </div>
      <div className="row">
        <span className="kv">{t("status.secondTankLabel")}</span>
        <span>{t("status.secondTankValue", { n: INCIDENT.secondTankGallons.toLocaleString() })}</span>
      </div>
      <div className="row">
        <span className="kv">{t("status.tempLabel")}</span>
        <span className="stat-bad">{t("status.tempValue")}</span>
      </div>
      <div className="row">
        <span className="kv">{t("status.evacuatedLabel")}</span>
        <span>{t("status.evacuatedValue", { n: INCIDENT.evacuatedCount.toLocaleString() })}</span>
      </div>
      <div className="row">
        <span className="kv">{t("status.governorLabel")}</span>
        <span className="stat-warn">{t("status.governorValue")}</span>
      </div>
    </section>
  );
}
