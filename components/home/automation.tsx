"use client"

import type React from "react"
import Image from "next/image"
import { Check, Clock, FileText, User } from "lucide-react"
import { t } from "@/contexts/language-context"
import Spark from "@/components/spark"
import Title from "@/components/title"
import { useChat, type Frame } from "./use-chat"
import styles from "./automation.module.css"

const JOBS = [
  { id: "orders", image: "/home/automation-orders.webp", values: [12, 4], unit: "× ", action: true },
  { id: "requests", image: "/home/automation-requests.webp", reply: true, action: true },
  { id: "reports", image: "/home/automation-reports.webp", values: [48, 41, 7], countUp: true, action: false },
] as const

type Job = (typeof JOBS)[number]

export default function Automation({ onChoose }: { onChoose: (text: string) => void }) {
  return (
    <section id="ai" className="wrap section">
      <div className="section-head center">
        <Title text={t("ai.title")} dim={t("ai.titleDim")} />
        <p className="lead">{t("ai.lead")}</p>
      </div>
      <div className={styles.jobs}>
        {JOBS.map((job, i) => (
          <JobCard key={job.id} job={job} featured={i === 0} onChoose={onChoose} />
        ))}
      </div>
    </section>
  )
}

/** One job: the result on a screen, then what happens today, what the AI does
 *  and what is left to the person. The matching step lights up with the chat. */
function JobCard({ job, featured, onChoose }: { job: Job; featured: boolean; onChoose: (text: string) => void }) {
  const k = `ai.${job.id}`
  const reply = t(`${k}.reply`)
  const { ref, frame } = useChat({
    rows: "values" in job ? job.values.length : 0,
    reply: "reply" in job ? reply : undefined,
    action: job.action,
  })
  const choice = t(`${k}.brief`)

  return (
    <article className={`${styles.job} ${featured ? `panel ${styles.featured}` : ""}`}>
      <div className={styles.text}>
        <h3>{t(`${k}.title`)}</h3>
        <dl className={styles.steps}>
          <div data-lit={frame.step === 0}>
            <dt>
              <i><Clock size={19} strokeWidth={1.8} aria-hidden="true" /></i>
              {t("ai.today")}
            </dt>
            <dd>{t(`${k}.today`)}</dd>
          </div>
          <div data-lit={frame.step === 1} className={styles.ai}>
            <dt>
              <i><Spark /></i>
              {t("ai.after")}
            </dt>
            <dd>
              <ul>
                {[0, 1, 2].map((n) => (
                  <li key={n}>
                    <Check size={17} strokeWidth={2.4} aria-hidden="true" />
                    {t(`${k}.step.${n}`)}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div data-lit={frame.step === 2}>
            <dt>
              <i><User size={19} strokeWidth={1.8} aria-hidden="true" /></i>
              {t("ai.you")}
            </dt>
            <dd>{t(`${k}.you`)}</dd>
          </div>
        </dl>
        <a
          href="#brief"
          className={`btn ${featured ? "btn-gloss" : ""}`}
          onClick={(e) => {
            e.preventDefault()
            onChoose(choice)
          }}
        >
          {t("ai.choose")}
        </a>
      </div>

      <div className={styles.visual}>
        <Image src={job.image} alt="" fill sizes={featured ? "(max-width: 820px) 100vw, 55vw" : "(max-width: 820px) 100vw, 50vw"} />
        <span className={styles.example}>{t("ai.example")}</span>
        <Chat ref={ref} job={job} frame={frame} />
      </div>
    </article>
  )
}

/** The conversation. Every part keeps its place from the start, so nothing
 *  jumps while it fills in. Decorative: the steps beside it say the same. */
function Chat({ ref, job, frame }: { ref: React.Ref<HTMLDivElement>; job: Job; frame: Frame }) {
  const k = `ai.${job.id}`
  const reply = t(`${k}.reply`)

  return (
    <div ref={ref} className={styles.chat} data-leaving={frame.leaving} aria-hidden="true">
      <div className={styles.turn}>
        <Typing show={frame.typingIn} fromAi={job.id === "reports"} />
        <div className={styles.message} data-show={frame.message}>
          <small>
            <span>{t(`${k}.from`)}</span>
            <span>{t(`${k}.time`)}</span>
          </small>
          {t(`${k}.message`)}
        </div>
      </div>

      <div className={styles.turn}>
        <Typing show={frame.typingOut} fromAi right />
        <div className={styles.card} data-show={frame.card}>
          <div className={styles.cardHead}>
            {t(`${k}.card`)}
            <Swap className={styles.pill} on={frame.ready} from={t(`${k}.pill`)} to={t(`${k}.pillDone`)} />
          </div>

          {"reply" in job && (
            <>
              <p>
                {reply.slice(0, frame.chars)}
                <span className={styles.untyped}>{reply.slice(frame.chars)}</span>
              </p>
              <span className={styles.file} data-show={frame.file}>
                <FileText size={16} strokeWidth={1.7} />
                {t(`${k}.file`)}
              </span>
            </>
          )}

          {"values" in job &&
            job.values.map((value, i) => (
              <div key={i} className={styles.row} data-show={i < frame.rows}>
                {t(`${k}.row.${i}`)}
                <b>
                  {"unit" in job ? job.unit : ""}
                  {"countUp" in job && i === frame.rows - 1 ? Math.round(value * frame.count) : value}
                </b>
              </div>
            ))}

          {job.action && (
            <div className={styles.action} data-show={frame.action}>
              <Swap on={frame.confirmed} from={t(`${k}.status`)} to={t(`${k}.statusDone`)} />
              <Swap
                className={styles.button}
                on={frame.confirmed}
                pressed={frame.pressed}
                from={t(`${k}.action`)}
                to={t(`${k}.actionDone`)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Typing({ show, fromAi, right }: { show: boolean; fromAi?: boolean; right?: boolean }) {
  if (!show) return null
  return (
    <div className={styles.typing} data-right={right}>
      {fromAi && <Spark />}
      <span>
        <i />
        <i />
        <i />
      </span>
    </div>
  )
}

/** Two texts in the same place: the box is as wide as the longer one. */
function Swap({ on, pressed, from, to, className = "" }: { on: boolean; pressed?: boolean; from: string; to: string; className?: string }) {
  return (
    <span className={`${styles.swap} ${className}`} data-on={on} data-pressed={pressed}>
      <span>{from}</span>
      <span>{to}</span>
    </span>
  )
}
