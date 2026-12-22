"use client"

import { useRef } from "react"
import { t } from "@/contexts/language-context"
import { NEED_AUTOMATION } from "@/lib/services"
import AboutIntro from "@/components/about-intro"
import BriefForm, { type BriefHandle } from "@/components/brief-form"
import Pricing from "@/components/pricing"
import Rules from "@/components/rules"
import StackStrip from "@/components/stack-strip"
import Title from "@/components/title"
import Automation from "@/components/home/automation"
import Faq from "@/components/home/faq"
import Guides from "@/components/home/guides"
import Hero from "@/components/home/hero"
import Reviews from "@/components/home/reviews"
import ServicesScroll, { type ServicesHandle } from "@/components/home/services-scroll"
import Steps from "@/components/home/steps"
import styles from "./home.module.css"

export default function HomeClient() {
  const services = useRef<ServicesHandle>(null)
  const form = useRef<BriefHandle>(null)
  const brief = useRef<HTMLElement>(null)

  // "I want this" and "Ask for a quote" land on the brief with the choice made
  const openBrief = (need: string, text?: string) => {
    services.current?.settle()
    form.current?.fill(need, text)
    brief.current?.scrollIntoView()
  }

  return (
    <>
      <Hero onPickService={(i) => services.current?.open(i)} />
      <div className="wrap">
        <StackStrip />
      </div>
      <Automation onChoose={(text) => openBrief(NEED_AUTOMATION, text)} />
      <ServicesScroll ref={services} />
      <Reviews />
      <Pricing onChoose={openBrief} />
      <Steps />
      <hr className={styles.rule} />
      <section id="chi-sono" className="wrap section">
        <AboutIntro>
          <p className="eyebrow">{t("about.eyebrow")}</p>
          <Title className="" text={t("about.home.title")} dim={t("about.titleDim")} />
          <p>{t("about.p1")}</p>
        </AboutIntro>
        <div className={styles.rules}>
          <Rules />
        </div>
      </section>
      <Guides />
      <Faq />
      <section ref={brief} id="brief" className={`wrap section center ${styles.brief}`}>
        <h2 className="h1 rise">{t("brief.title")}</h2>
        <p className="lead">{t("brief.lead")}</p>
        <div className={styles.form}>
          <BriefForm ref={form} />
        </div>
        <ul className={styles.badges}>
          {[0, 1, 2].map((i) => (
            <li key={i}>{t(`brief.badge.${i}`)}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
