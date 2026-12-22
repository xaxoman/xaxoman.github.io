"use client"

import type React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { t } from "@/contexts/language-context"
import { NEED_AGENCY, SERVICES } from "@/lib/services"
import { SERVICE_ICONS } from "./service-icons"
import Title from "./title"
import styles from "./pricing.module.css"

/** The black floods in from where the pointer enters a card and drains towards
 *  where it leaves; in between, a light follows it and the card leans to it. */
type Pointer = React.PointerEvent<HTMLElement>
const place = (e: Pointer, x: string, y: string) => {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty(x, `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty(y, `${e.clientY - box.top}px`)
  return { x: (e.clientX - box.left) / box.width - 0.5, y: (e.clientY - box.top) / box.height - 0.5 }
}
const lean = (e: Pointer, x: number, y: number) => {
  e.currentTarget.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`)
  e.currentTarget.style.setProperty("--rx", `${(y * -7).toFixed(2)}deg`)
}
const enter = (e: Pointer) => {
  if (e.pointerType !== "mouse") return
  place(e, "--fx", "--fy")
  place(e, "--lx", "--ly")
}
const follow = (e: Pointer) => {
  if (e.pointerType !== "mouse") return
  const at = place(e, "--lx", "--ly")
  lean(e, at.x, at.y)
}
const leave = (e: Pointer) => {
  if (e.pointerType !== "mouse") return
  place(e, "--fx", "--fy")
  lean(e, 0, 0)
}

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
          <article
            key={s.id}
            style={{ "--c": SERVICE_ICONS[i].color } as React.CSSProperties}
            onPointerEnter={enter}
            onPointerMove={follow}
            onPointerLeave={leave}
          >
            <span className={styles.flood} aria-hidden="true" />
            <span className={styles.light} aria-hidden="true" />
            <span className={styles.icon} data-dark={i === 3} aria-hidden="true">
              {SERVICE_ICONS[i].icon}
            </span>
            <h3>{t(`price.${s.id}.name`)}</h3>
            <p className={styles.cost}>
              {t(`price.${s.id}.cost`)}
              {s.id !== "automation" && <small> {t("price.vat")}</small>}
            </p>
            <p className={styles.who}>{t(`price.${s.id}.who`)}</p>
            <ul>
              {[0, 1, 2, 3].map((n) => (
                <li key={n} style={{ "--n": n } as React.CSSProperties}>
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
