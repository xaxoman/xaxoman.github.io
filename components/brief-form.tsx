"use client"

import type React from "react"
import { useImperativeHandle, useRef, useState } from "react"
import { t } from "@/contexts/language-context"
import styles from "./brief-form.module.css"

const WEB3FORMS_ACCESS_KEY = "dcb39c5a-4bb5-4ae3-8108-449c261f52cc"
const NEEDS = [0, 1, 2, 3, 4, 5]
const TIMELINES = [0, 1, 2, 3]

export type BriefHandle = {
  /** Chooses what is needed and, if given, writes the opening of the message. */
  fill: (need: string, text?: string) => void
}

export default function BriefForm({ ref }: { ref?: React.Ref<BriefHandle> }) {
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [need, setNeed] = useState("")
  const [text, setText] = useState("")
  const needs = NEEDS.map((i) => t(`brief.need.${i}`))
  const timelines = TIMELINES.map((i) => t(`brief.timeline.${i}`))

  useImperativeHandle(
    ref,
    () => ({
      fill(nextNeed, nextText) {
        if (NEEDS.includes(Number(nextNeed))) setNeed(nextNeed)
        if (nextText) setText(nextText)
        setStatus((s) => (s === "sent" ? "idle" : s))
      },
    }),
    [],
  )

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setStatus("sending")
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New project brief from ${data.get("name")}`,
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          need: needs[Number(need)],
          timeline: timelines[Number(data.get("timeline"))],
          message: text,
          botcheck: data.get("botcheck"),
        }),
      })
      const result = await response.json()
      if (!result.success) throw new Error("rejected")
      form.current?.reset()
      setNeed("")
      setText("")
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent")
    return (
      <div className={`${styles.box} ${styles.sent}`} role="status">
        <h3 className="h3">{t("brief.sent.title")}</h3>
        <p>{t("brief.sent.text")}</p>
        <button type="button" className="btn" onClick={() => setStatus("idle")}>
          {t("brief.sent.again")}
        </button>
      </div>
    )

  return (
    <form ref={form} className={`${styles.box} ${styles.form}`} onSubmit={onSubmit}>
      <label className="field">
        <span>{t("brief.need")}</span>
        <select name="need" required value={need} onChange={(e) => setNeed(e.target.value)}>
          <option value="" disabled>
            {t("brief.need.choose")}
          </option>
          {needs.map((label, i) => (
            <option key={i} value={i}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{t("brief.timeline")}</span>
        <select name="timeline">
          {timelines.map((label, i) => (
            <option key={i} value={i}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{t("brief.name")}</span>
        <input name="name" required autoComplete="name" placeholder={t("brief.name.placeholder")} />
      </label>
      <label className="field">
        <span>{t("brief.email")}</span>
        <input name="email" type="email" required autoComplete="email" placeholder={t("brief.email.placeholder")} />
      </label>
      <label className={`field ${styles.wide}`}>
        <span>{t("brief.company")}</span>
        <input name="company" autoComplete="organization" />
      </label>
      <label className={`field ${styles.wide}`}>
        <span>{t("brief.text")}</span>
        <textarea name="brief" rows={5} required placeholder={t("brief.text.placeholder")} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {/* Left empty by people, filled in by bots */}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />

      <div className={`${styles.wide} ${styles.send}`}>
        <button type="submit" className="btn btn-gloss" disabled={status === "sending"}>
          {status === "sending" ? t("brief.sending") : t("brief.send")}
        </button>
        <span>{t("brief.note")}</span>
      </div>
      {status === "error" && (
        <p className={`${styles.wide} ${styles.error}`} role="alert">
          {t("brief.error")}
        </p>
      )}
    </form>
  )
}
