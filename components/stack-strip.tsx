import { t } from "@/contexts/language-context"
import { STACK } from "@/app/about/stack"
import styles from "./stack-strip.module.css"

/** The tools, scrolling by. The second copy closes the loop and is hidden from
 *  assistive technology. */
export default function StackStrip() {
  return (
    <div className={styles.strip}>
      <p>{t("stack.title")}</p>
      <div className={styles.window}>
        <ul>
          {[...STACK, ...STACK].map((tool, i) => (
            <li key={i} aria-hidden={i >= STACK.length || undefined}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                <path d={tool.path} />
              </svg>
              {tool.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
