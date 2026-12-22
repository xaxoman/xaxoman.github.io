"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "@/hooks/use-media-query"

/** What is on screen at one moment of an example conversation. */
export type Frame = {
  playing: boolean
  typingIn: boolean
  message: boolean
  typingOut: boolean
  card: boolean
  /** Characters of the written reply already typed. */
  chars: number
  file: boolean
  /** Rows shown, and how far the last one has counted up (0 to 1). */
  rows: number
  count: number
  ready: boolean
  action: boolean
  pressed: boolean
  confirmed: boolean
  leaving: boolean
  /** Which of the three explained steps is happening: today, the AI, you. */
  step: number
}

/** The finished conversation: what is shown without JavaScript, without motion
 *  and while the card is off screen. */
export const FINISHED: Frame = {
  playing: false,
  typingIn: false,
  message: true,
  typingOut: false,
  card: true,
  chars: Infinity,
  file: true,
  rows: Infinity,
  count: 1,
  ready: true,
  action: true,
  pressed: false,
  confirmed: true,
  leaving: false,
  step: -1,
}

const EMPTY: Frame = {
  ...FINISHED,
  playing: true,
  message: false,
  card: false,
  chars: 0,
  file: false,
  rows: 0,
  count: 0,
  ready: false,
  action: false,
  confirmed: false,
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Plays the conversation on a loop while at least half of it is visible. */
export function useChat({ rows = 0, reply, action }: { rows?: number; reply?: string; action: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState<Frame>(FINISHED)
  const still = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || still) {
      setFrame(FINISHED)
      return
    }

    let run = 0
    let started = false
    const patch = (next: Partial<Frame>) => setFrame((f) => ({ ...f, ...next }))

    const play = async () => {
      const me = ++run
      /** Waits, applies the change, and reports whether this run is still the current one. */
      const after = async (ms: number, next: Partial<Frame> = {}) => {
        await wait(ms)
        if (me !== run) return false
        patch(next)
        return true
      }

      while (me === run) {
        setFrame({ ...EMPTY, step: 0 })
        if (!(await after(500, { typingIn: true }))) return
        if (!(await after(1300, { typingIn: false, message: true }))) return
        if (!(await after(1100, { typingOut: true, step: 1 }))) return
        if (!(await after(1300, { typingOut: false, card: true }))) return

        if (reply) {
          if (!(await after(350))) return
          for (let n = 1; n <= reply.length; n++) {
            // A breath after punctuation, as when someone types
            if (!(await after(/[.,!]/.test(reply[n - 2] ?? "") ? 190 : 30, { chars: n }))) return
          }
          if (!(await after(350, { file: true }))) return
        }
        for (let row = 1; row <= rows; row++) {
          if (!(await after(480, { rows: row, count: 0 }))) return
          for (let n = 1; n <= 12; n++) if (!(await after(28, { count: n / 12 }))) return
        }

        if (!(await after(500, { ready: true, step: action ? 1 : 2 }))) return
        if (action) {
          if (!(await after(450, { action: true, step: 2 }))) return
          if (!(await after(1500, { pressed: true }))) return
          if (!(await after(200, { pressed: false, confirmed: true }))) return
        }
        if (!(await after(4600, { leaving: true }))) return
        if (!(await after(450))) return
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          started = false
          run++
          setFrame(FINISHED)
        } else if (entry.intersectionRatio >= 0.5) {
          if (!started) {
            started = true
            play()
          }
        } else if (!started) {
          // Coming into view: start from an empty screen, not from the end
          setFrame(EMPTY)
        }
      },
      { threshold: [0, 0.5] },
    )
    observer.observe(el)
    return () => {
      run++
      observer.disconnect()
    }
  }, [still, rows, reply, action])

  return { ref, frame }
}
