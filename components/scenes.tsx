import type React from "react"
import Image from "next/image"
import { FileCheck2, Mail } from "lucide-react"
import { t } from "@/contexts/language-context"
import Spark from "./spark"
import styles from "./scenes.module.css"

const PHOTOS = ["service-website", "service-shop", "service-app", "service-automation"]

/** One example screen per service, over a photograph. Decorative. */
export default function Scene({ index, className = "" }: { index: number; className?: string }) {
  return (
    <div className={`${styles.scene} ${className}`} aria-hidden="true">
      <Image src={`/home/${PHOTOS[index]}.webp`} alt="" fill sizes="(max-width: 820px) 100vw, 50vw" />
      {[<Site key="0" />, <Cart key="1" />, <App key="2" />, <Flow key="3" />][index]}
      <span className={styles.example}>{t("scene.example")}</span>
    </div>
  )
}

function Site() {
  return (
    <div className={`${styles.window} ${styles.site}`}>
      <div className={styles.bar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>{t("scene.site.url")}</span>
      </div>
      <div className={styles.cover}>
        <Image src="/home/example-restaurant.webp" alt="" fill sizes="520px" />
        <strong>{t("scene.site.title")}</strong>
        <b>{t("scene.site.cta")}</b>
      </div>
      <div className={styles.facts}>
        {["menu", "hours", "where"].map((k) => (
          <span key={k}>
            {t(`scene.site.${k}`)}
            <small>{t(`scene.site.${k}Note`)}</small>
          </span>
        ))}
      </div>
    </div>
  )
}

function Cart() {
  const items = [
    { image: "/home/example-vase.webp", price: "18 €" },
    { image: "/home/example-mug.webp", price: "14 €" },
  ]
  return (
    <div className={`${styles.window} ${styles.cart}`}>
      <div className={styles.bar}>
        {t("scene.cart.title")}
        <small>{t("scene.cart.count")}</small>
      </div>
      {items.map((item, i) => (
        <div key={item.image} className={styles.item}>
          <Image src={item.image} alt="" width={62} height={62} />
          <span>
            {t(`scene.cart.item.${i}`)}
            <small>{t(`scene.cart.item.${i}.note`)}</small>
          </span>
          {item.price}
        </div>
      ))}
      <div className={styles.sums}>
        <span>
          {t("scene.cart.shipping")} <span>5 €</span>
        </span>
        <span className={styles.total}>
          {t("scene.cart.total")} <span>37 €</span>
        </span>
      </div>
      <div className={styles.pay}>{t("scene.cart.pay")}</div>
    </div>
  )
}

function App() {
  return (
    <div className={styles.phone}>
      <div>
        <strong>{t("scene.app.title")}</strong>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={styles.task} data-done={i < 2}>
            <i />
            {t(`scene.app.task.${i}`)}
          </span>
        ))}
        <b>{t("scene.app.add")}</b>
      </div>
    </div>
  )
}

function Flow() {
  const icons: React.ReactNode[] = [<Mail key="0" size={26} strokeWidth={1.6} />, <Spark key="1" />, <FileCheck2 key="2" size={26} strokeWidth={1.6} />]
  return (
    <div className={styles.flow}>
      {icons.map((icon, i) => (
        <div key={i} className={styles.window}>
          {icon}
          <span>
            {t(`scene.flow.${i}`)}
            <small>{t(`scene.flow.${i}.note`)}</small>
          </span>
        </div>
      ))}
    </div>
  )
}
