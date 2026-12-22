"use client"

import type React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { t } from "@/contexts/language-context"
import { NEED_AGENCY, SERVICES } from "@/lib/services"
import Title from "./title"
import styles from "./pricing.module.css"

/** Price list. With `onChoose` the buttons fill in the brief on the same page;
 *  without it they lead to the contact page with the choice already made. */
export default function Pricing({ onChoose }: { onChoose?: (need: string) => void }) {
  const ask = (need: string, className: string, children: React.ReactNode) =>
    onChoose ? (
      <a
        href="#brief"
        className={className}
        onClick={(e) => {
          e.preventDefault()
          onChoose(need)
        }}
      >
        {children}
      </a>
    ) : (
      <Link href={`/contact?need=${need}`} className={className}>
        {children}
      </Link>
    )

  return (
    <section id="prezzi" className="wrap section">
      <div className="section-head center">
        <Title text={t("price.title")} dim={t("price.titleDim")} />
        <p className="lead">{t("price.lead")}</p>
      </div>

      <div className={styles.plans}>
        {SERVICES.map((s, i) => (
          <article key={s.id}>
            <h3>{t(`price.${s.id}.name`)}</h3>
            <p className={styles.cost}>
              {t(`price.${s.id}.cost`)}
              {s.id !== "automation" && <small> {t("price.vat")}</small>}
            </p>
            <p className={styles.time}>{t(`price.${s.id}.time`)}</p>
            <p className={styles.who}>{t(`price.${s.id}.who`)}</p>
            <ul>
              {[0, 1, 2, 3].map((n) => (
                <li key={n}>
                  <Check className="tick" aria-hidden="true" />
                  {t(`price.${s.id}.item.${n}`)}
                </li>
              ))}
            </ul>
            {ask(
              String(i),
              `btn ${i === 0 ? "btn-gloss" : ""} ${styles.ask}`,
              <>
                {t("price.ask")}
                <span className="sr-only">: {t(`price.${s.id}.name`)}</span>
              </>,
            )}
          </article>
        ))}
      </div>

      <div className={styles.extra}>
        <div>
          <h3>{t("price.extra.title")}</h3>
          <p>{t("price.extra.text")}</p>
        </div>
        <dl>
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <dt>{t(`price.extra.${i}`)}</dt>
              <dd>{t(`price.extra.${i}.cost`)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className={styles.agency}>
        {t("price.agency")} {ask(NEED_AGENCY, "underlined", t("price.agency.cta"))}
      </p>
    </section>
  )
}
