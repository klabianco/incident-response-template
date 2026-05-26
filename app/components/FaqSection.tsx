"use client";

import { HOTLINES } from "../data";
import { useT } from "../i18n/context";

export default function FaqSection() {
  const { t } = useT();
  const ocPhone = HOTLINES.ocPublicInfo.number;

  return (
    <section id="chemistry">
      <h2>{t("faq.title")}</h2>
      <p>{t("faq.intro1")}</p>
      <p>{t("faq.intro2")}</p>

      <details>
        <summary>{t("faq.dangerousQ")}</summary>
        <p>{t("faq.dangerousA1")}</p>
        <p>{t("faq.dangerousA2")}</p>
        <p>{t("faq.dangerousA3")}</p>
        <p>{t("faq.dangerousA4")}</p>
      </details>
      <details>
        <summary>{t("faq.twoTanksQ")}</summary>
        <p>{t("faq.twoTanksA1")}</p>
        <p>{t("faq.twoTanksA2")}</p>
        <p>{t("faq.twoTanksA3")}</p>
      </details>

      <details>
        <summary>{t("faq.smellQ")}</summary>
        <p>
          {t("faq.smellA1", { phone: ocPhone })
            .split(ocPhone)
            .flatMap((seg, i, arr) =>
              i < arr.length - 1
                ? [
                    <span key={`s${i}`}>{seg}</span>,
                    <a key={`l${i}`} href={`tel:${ocPhone}`}>{ocPhone}</a>,
                  ]
                : [<span key={`s${i}`}>{seg}</span>]
            )}
        </p>
        <p>{t("faq.smellA2")}</p>
      </details>

      <details>
        <summary>{t("faq.colorsQ")}</summary>
        <p>{t("faq.colorsA1")}</p>
        <p>
          <strong>{t("faq.colorsA2")}</strong>
          <br />• {t("faq.colorsA2a")}
          <br />• {t("faq.colorsA2b")}
          <br />• {t("faq.colorsA2c")}
        </p>
        <p>
          <strong>{t("faq.colorsA3")}</strong>
          <br />• <span style={{ color: "#ff5252" }}>{t("faq.colorsA3a")}</span>
          <br />• <span style={{ color: "#ffb020" }}>{t("faq.colorsA3b")}</span>
          <br />• <span style={{ color: "#ffe066" }}>{t("faq.colorsA3c")}</span>
        </p>
        <p className="kv" style={{ fontSize: 13 }}>{t("faq.colorsA4")}</p>
      </details>

      <details>
        <summary>{t("faq.valveQ")}</summary>
        <p>{t("faq.valveA1")}</p>
        <p>{t("faq.valveA2")}</p>
        <p>{t("faq.valveA3")}</p>
      </details>

      <details>
        <summary>{t("faq.heatingQ")}</summary>
        <p>{t("faq.heatingA1")}</p>
        <p>{t("faq.heatingA2")}</p>
      </details>

      <details>
        <summary>{t("faq.waterQ")}</summary>
        <p>{t("faq.waterA")}</p>
      </details>

      <details>
        <summary>{t("faq.failQ")}</summary>
        <p><strong>{t("faq.failA1")}</strong></p>
        <p><strong>{t("faq.failA2")}</strong></p>
      </details>

      <details>
        <summary>{t("faq.explodeWhatQ")}</summary>
        <p>{t("faq.explodeWhatA1")}</p>
        <p>{t("faq.explodeWhatA2")}</p>
        <p>{t("faq.explodeWhatA3")}</p>
        <p>{t("faq.explodeWhatA4")}</p>
        <p>{t("faq.explodeWhatA5")}</p>
      </details>
    </section>
  );
}
