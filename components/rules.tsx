import type React from "react"
import { Check } from "lucide-react"
import { t } from "@/contexts/language-context"
import Title from "./title"
import styles from "./rules.module.css"

/** Four working rules, each with a small picture that explains it at a glance. */
export default function Rules() {
  const pictures: React.ReactNode[] = [
    <div key="0" className={styles.quote}>
      <b>{t("rule.pic.quote")}</b>
      <span>
        <Check strokeWidth={3.4} />
        {t("rule.pic.fixed")}
      </span>
    </div>,
    ["domain", "code", "accounts"].map((k) => (
      <div key={k} className={styles.owned}>
        {t(`rule.pic.${k}`)}
        <b>{t("rule.pic.yours")}</b>
      </div>
    )),
    <div key="2" className={styles.talk}>
      <span>{t("rule.pic.jargon")}</span>
      <b>{t("rule.pic.plain")}</b>
    </div>,
    ["manual", "auto"].map((k) => (
      <div key={k} className={styles.toggle} data-on={k === "auto"}>
        {t(`rule.pic.${k}`)}
        <i />
      </div>
    )),
  ]

  return (
    <>
      <div className={styles.head}>
        <Title text={t("rules.title")} dim={t("rules.titleDim")} />
      </div>
      <ul className={styles.rules}>
        {pictures.map((picture, i) => (
          <li key={i}>
            <div className={styles.picture} aria-hidden="true">
              {picture}
            </div>
            <h3>{t(`rule.${i}.title`)}</h3>
            <p>{t(`rule.${i}.description`)}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
