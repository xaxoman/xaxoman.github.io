"use client"

import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { t } from "@/contexts/language-context"
import { SERVICES } from "@/lib/services"
import CtaBand from "@/components/cta-band"
import Pricing from "@/components/pricing"
import Scene from "@/components/scenes"
import Title from "@/components/title"
import styles from "./services.module.css"

/** The guide that goes deeper into each service. */
const GUIDES = [
  "sito-web-aziende-manifatturiere",
  "aprire-ecommerce-negozio-fisico",
  "portale-ordini-b2b",
  "gestionale-su-misura-vs-excel",
]

export default function ServicesClient() {
  return (
    <>
      <div className={`wrap ${styles.intro}`}>
        <p className="eyebrow">{t("services.eyebrow")}</p>
        <Title as="h1" text={t("services.title")} dim={t("services.titleDim")} />
        <p className="lead">{t("services.lead")}</p>
      </div>

      <div className={`wrap ${styles.services}`}>
        {SERVICES.map((s, i) => (
          <section key={s.id} id={s.anchor} className={styles.service}>
            <div className={styles.text}>
              <p className={styles.name}>
                <span>{`0${i + 1}`}</span>
                {t(`service.${s.id}.title`)}
                <b>{t(`service.${s.id}.from`)}</b>
              </p>
              <h2>{t(`services.${s.id}.title`)}</h2>
              <p className={styles.description}>{t(`services.${s.id}.description`)}</p>
              <ul>
                {[0, 1, 2, 3, 4].map((n) => (
                  <li key={n}>
                    <Check className="tick" aria-hidden="true" />
                    {t(`services.${s.id}.row.${n}`)}
                  </li>
                ))}
              </ul>
              <div className={styles.links}>
                <Link href={`/contact?need=${i}`} className="btn btn-sm">
                  {t("price.ask")}
                  <span className="sr-only">: {t(`service.${s.id}.title`)}</span>
                </Link>
                <Link href={`/blog/${GUIDES[i]}`} className={styles.guide}>
                  {t("services.guide")}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Scene index={i} className={styles.scene} />
          </section>
        ))}
      </div>

      <Pricing />

      <div className={`wrap ${styles.close}`}>
        <CtaBand text={t("services.cta")} label={t("nav.cta")} />
      </div>
    </>
  )
}
