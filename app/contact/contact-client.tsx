"use client"

import { useEffect, useRef } from "react"
import { Calendar, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { t } from "@/contexts/language-context"
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/links"
import BriefForm, { type BriefHandle } from "@/components/brief-form"
import Title from "@/components/title"
import CalEmbed from "./CalEmbed"
import styles from "./contact.module.css"

export default function ContactClient() {
  const form = useRef<BriefHandle>(null)

  // Arriving from a price: /contact?need=1 opens with the e-commerce choice made
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need")
    if (need) form.current?.fill(need)
  }, [])

  return (
    <div className={`wrap ${styles.page}`}>
      <div className={styles.intro}>
        <p className="eyebrow">{t("contact.eyebrow")}</p>
        <Title as="h1" text={t("contact.title")} dim={t("contact.titleDim")} />
        <p className="lead">{t("contact.lead")}</p>
      </div>

      <div className={styles.columns}>
        <BriefForm ref={form} />

        <div className={styles.side}>
          <section className={`panel ${styles.next}`}>
            <h2>{t("contact.next.title")}</h2>
            <ol>
              {[0, 1, 2].map((i) => (
                <li key={i}>
                  <span>{i + 1}</span>
                  {t(`contact.next.${i}`)}
                </li>
              ))}
            </ol>
          </section>
          <section className={styles.direct}>
            <h2>{t("contact.direct.title")}</h2>
            <ul>
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <Calendar size={18} aria-hidden="true" />
                <CalEmbed />
              </li>
              <li>
                <Linkedin size={18} aria-hidden="true" />
                <a href={LINKEDIN} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </li>
              <li>
                <Github size={18} aria-hidden="true" />
                <a href={GITHUB} target="_blank" rel="noopener">
                  GitHub
                </a>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                {t("contact.location")}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
