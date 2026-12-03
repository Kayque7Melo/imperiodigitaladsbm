'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const lastStage = 3
const playbackDuration = 9000

export function useMessageJourney() {
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const position = useRef(0)
  const rawScroll = useRef(0)
  const anchor = useRef<{ scroll: number; progress: number } | null>(null)
  const animation = useRef(0)
  const manual = useRef(false)
  const reduced = useRef(false)
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [scrollEnabled, setScrollEnabled] = useState(false)

  const paint = useCallback((progress: number) => {
    const value = clamp(progress)
    const chapter = Math.min(lastStage, Math.floor(value * lastStage + .025))
    const rendered = reduced.current ? chapter / lastStage : value
    position.current = value
    if (pin.current) {
      const mobile = window.matchMedia('(max-width: 840px)').matches
      const scaled = rendered * lastStage
      const leg = Math.min(lastStage - 1, Math.floor(scaled))
      const legProgress = scaled >= lastStage ? 1 : clamp(scaled - leg)
      const segment = pin.current.querySelector<SVGPathElement>(
        '.journey-circuit--' + (mobile ? 'compact' : 'wide') + ' .journey-signal--' + leg
      )
      if (!segment) return
      const point = segment.getPointAtLength(segment.getTotalLength() * legProgress)
      const x = point.x / 10
      const y = point.y / 4
      pin.current.style.setProperty('--journey-progress', String(rendered))
      pin.current.style.setProperty('--journey-x', `${x.toFixed(3)}%`)
      pin.current.style.setProperty('--journey-y', `${y.toFixed(3)}%`)
      for (let index = 0; index < lastStage; index++) {
        pin.current.style.setProperty(`--journey-leg-${index}`, String(clamp(scaled - index)))
      }
    }
    setStage(current => current === chapter ? current : chapter)
  }, [])

  const stop = useCallback(() => {
    cancelAnimationFrame(animation.current)
    animation.current = 0
    setPlaying(false)
  }, [])

  useEffect(() => {
    const rail = track.current
    const panel = pin.current
    if (!rail || !panel) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = true
    let topInset = 0
    let pinned = false

    function read() {
      frame = 0
      if (!rail || !panel || reduced.current || !visible) return
      const rect = rail.getBoundingClientRect()
      // Leave a short hold at both ends so the receipt is readable before unpinning.
      const raw = pinned
        ? clamp(((topInset - rect.top) / Math.max(1, rect.height - panel.offsetHeight) - .055) / .80)
        : clamp((window.innerHeight * .75 - rect.top) / Math.max(1, rect.height + window.innerHeight * .15))
      rawScroll.current = raw
      if (manual.current) return
      const pivot = anchor.current
      if (!pivot) { paint(raw); return }
      // Continue smoothly from the last manual selection or paused frame.
      if (Math.abs(raw - pivot.scroll) < .0001) return
      const value = raw < pivot.scroll
        ? pivot.progress * (raw / Math.max(.0001, pivot.scroll))
        : pivot.progress + (1 - pivot.progress) * ((raw - pivot.scroll) / Math.max(.0001, 1 - pivot.scroll))
      paint(value)
      if (raw === 0 || raw === 1) anchor.current = null
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(read)
    }
    function measure() {
      if (!rail || !panel) return
      reduced.current = preference.matches
      topInset = parseFloat(getComputedStyle(panel).top) || 0
      pinned = !reduced.current && panel.offsetHeight + topInset + 12 <= window.innerHeight
      rail.dataset.pinned = String(pinned)
      setScrollEnabled(!reduced.current)
      schedule()
    }
    function preferenceChanged() {
      stop()
      manual.current = false
      anchor.current = null
      measure()
      paint(position.current)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) schedule()
      else {
        stop()
        manual.current = false
        anchor.current = null
        if (!reduced.current) paint(entry.boundingClientRect.bottom <= 0 ? 1 : 0)
      }
    })
    observer.observe(rail)
    const sizes = new ResizeObserver(measure)
    sizes.observe(panel)
    measure()
    function visibility() { if (document.hidden) stop(); else schedule() }
    function resumeScrolling() {
      if (!manual.current) return
      manual.current = false
      stop()
      anchor.current = { scroll: rawScroll.current, progress: position.current }
    }
    function keyboardScroll(event: KeyboardEvent) {
      if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(event.key) ||
          (event.key === ' ' && !(event.target instanceof HTMLButtonElement))) resumeScrolling()
    }
    function scrollbar(event: PointerEvent) {
      if (event.clientX >= document.documentElement.clientWidth) resumeScrolling()
    }
    window.addEventListener('wheel', resumeScrolling, { passive: true })
    window.addEventListener('touchmove', resumeScrolling, { passive: true })
    window.addEventListener('keydown', keyboardScroll)
    window.addEventListener('pointerdown', scrollbar)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    preference.addEventListener('change', preferenceChanged)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      observer.disconnect()
      sizes.disconnect()
      preference.removeEventListener('change', preferenceChanged)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('wheel', resumeScrolling)
      window.removeEventListener('touchmove', resumeScrolling)
      window.removeEventListener('keydown', keyboardScroll)
      window.removeEventListener('pointerdown', scrollbar)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(animation.current)
    }
  }, [paint, stop])

  function run(to: number, duration: number, isPlayback: boolean) {
    stop()
    manual.current = true
    const from = position.current
    if (!duration || from === to) {
      paint(to)
      anchor.current = { scroll: rawScroll.current, progress: to }
      return
    }
    const start = performance.now()
    setPlaying(isPlayback)
    function tick(now: number) {
      const elapsed = clamp((now - start) / duration)
      const fraction = isPlayback ? elapsed : elapsed * elapsed * (3 - 2 * elapsed)
      const value = from + (to - from) * fraction
      paint(value)
      anchor.current = { scroll: rawScroll.current, progress: value }
      if (elapsed < 1) animation.current = requestAnimationFrame(tick)
      else stop()
    }
    animation.current = requestAnimationFrame(tick)
  }

  function seek(index: number) {
    const to = index / lastStage
    run(to, reduced.current ? 0 : Math.abs(to - position.current) * 620, false)
  }
  function togglePlay() {
    if (playing) { stop(); return }
    if (position.current >= .99) paint(0)
    run(1, (1 - position.current) * playbackDuration, true)
  }
  return { track, pin, stage, playing, scrollEnabled, seek, togglePlay }
}
