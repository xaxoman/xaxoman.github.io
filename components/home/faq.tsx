import { t } from "@/contexts/language-context"
import JsonLd from "@/components/json-ld"
import Title from "@/components/title"
import styles from "./faq.module.css"

export default function Faq() {
  const questions = [0, 1, 2, 3, 4, 5].map((i) => ({ q: t(`faq.${i}.q`), a: t(`faq.${i}.a`) }))

  return (
    <section id="faq" className="wrap section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <div className="section-head center">
        <p className="eyebrow">{t("faq.eyebrow")}</p>
        <Title text={t("faq.title")} dim={t("faq.titleDim")} />
      </div>
      <div className={styles.list}>
        {questions.map(({ q, a }, i) => (
          <details key={i} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
