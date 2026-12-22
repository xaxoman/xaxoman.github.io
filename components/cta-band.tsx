import Link from "next/link"
import styles from "./cta-band.module.css"

/** Black band that closes a page with a single way forward. */
export default function CtaBand({ text, label }: { text: string; label: string }) {
  return (
    <div className={`panel ${styles.band}`}>
      <p>{text}</p>
      <Link href="/contact" className="btn btn-gloss">
        {label}
      </Link>
    </div>
  )
}
