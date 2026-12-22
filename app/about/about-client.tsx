"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { t } from "@/contexts/language-context"
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/links"
import AboutIntro from "@/components/about-intro"
import CtaBand from "@/components/cta-band"
import Rules from "@/components/rules"
import StackStrip from "@/components/stack-strip"
import Title from "@/components/title"
import styles from "./about.module.css"

export default function AboutClient() {
  return (
    <>
      <div className={`wrap ${styles.intro}`}>
        <AboutIntro status>
          <p className="eyebrow">{t("about.eyebrow")}</p>
          <Title as="h1" className="" text={t("about.title")} dim={t("about.titleDim")} />
          <p>{t("about.p0")}</p>
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
          <div className={styles.links}>
            <a href={GITHUB} target="_blank" rel="noopener" className="btn btn-sm">
              <Github size={17} aria-hidden="true" /> GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener" className="btn btn-sm">
              <Linkedin size={17} aria-hidden="true" /> LinkedIn
            </a>
            <a href={`mailto:${EMAIL}`} className="btn btn-sm">
              <Mail size={17} aria-hidden="true" /> Email
            </a>
          </div>
        </AboutIntro>
        <StackStrip />
      </div>
      <section className="wrap section">
        <Rules />
      </section>
      <div className={`wrap ${styles.close}`}>
        <CtaBand text={t("about.cta")} label={t("nav.cta")} />
      </div>
    </>
  )
}
