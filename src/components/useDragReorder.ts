'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items
  const next = [...items]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

/** Slot a dragged row lands in, given the resting midpoints of every row. */
export function dropIndex(mids: number[], from: number, offset: number): number {
  const center = mids[from] + offset
  let to = from
  while (to > 0 && center < mids[to - 1]) to--
  while (to < mids.length - 1 && center > mids[to + 1]) to++
  return to
}

type Drag = { from: number; to: number; offset: number; shift: number }

const START_DISTANCE = 5
const TOUCH_HOLD_MS = 220
const EDGE = 70

/**
 * Pointer-driven vertical reordering for mouse, pen, and touch.
 * Mouse drags start anywhere on a row. Touch drags start at once on an element
 * marked `data-drag-handle`, or after a short hold elsewhere so the page can still scroll.
 */
export function useDragReorder(onMove: (from: number, to: number) => void, disabled = false) {
  const listRef = useRef<HTMLOListElement>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const cleanup = useRef<(() => void) | null>(null)
  const justDragged = useRef(false)
  const onMoveRef = useRef(onMove)
  useEffect(() => {
    onMoveRef.current = onMove
  })
  useEffect(() => () => cleanup.current?.(), [])

  function onPointerDown(e: PointerEvent<HTMLElement>, from: number) {
    const list = listRef.current
    const target = e.target as HTMLElement
    if (disabled || !list || e.button !== 0 || cleanup.current) return
    if (target.closest('button, a, input, textarea')) return

    const touch = e.pointerType === 'touch'
    const onHandle = Boolean(target.closest('[data-drag-handle]'))
    const rows = Array.from(list.children) as HTMLElement[]
    const rects = rows.map((r) => r.getBoundingClientRect())
    const mids = rects.map((r) => r.top + r.height / 2)
    const gap = rects.length > 1 ? rects[1].top - rects[0].bottom : 0
    const shift = rects[from].height + gap
    const startY = e.clientY
    const startScroll = window.scrollY
    const pointerId = e.pointerId
    let y = startY
    let armed = !touch || onHandle
    let active = false
    let to = from
    let frame = 0
    let hold = 0

    const update = () => {
      const min = rects[0].top - rects[from].top
      const max = rects[rects.length - 1].bottom - rects[from].bottom
      const raw = y - startY + window.scrollY - startScroll
      const offset = Math.max(min, Math.min(max, raw))
      // Use the unclamped distance so rows of different heights can reach either end.
      to = dropIndex(mids, from, raw)
      setDrag({ from, to, offset, shift })
    }
    const autoScroll = () => {
      const dy = y < EDGE ? -8 : y > window.innerHeight - EDGE ? 8 : 0
      if (dy) {
        window.scrollBy(0, dy)
        update()
      }
      frame = requestAnimationFrame(autoScroll)
    }
    const begin = () => {
      active = true
      update()
      frame = requestAnimationFrame(autoScroll)
    }
    if (!armed) {
      hold = window.setTimeout(() => {
        armed = true
        begin()
      }, TOUCH_HOLD_MS)
    }

    const move = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return
      y = ev.clientY
      if (!active) {
        if (Math.abs(y - startY) < START_DISTANCE) return
        if (!armed) return stop()
        begin()
      }
      update()
    }
    const blockScroll = (ev: TouchEvent) => {
      if (armed && ev.cancelable) ev.preventDefault()
    }
    const blockMenu = (ev: Event) => {
      if (touch) ev.preventDefault()
    }
    const up = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return
      const commit = active
      stop()
      if (!commit) return
      justDragged.current = true
      window.setTimeout(() => (justDragged.current = false), 0)
      if (to !== from) onMoveRef.current(from, to)
    }
    const cancel = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId === pointerId) stop()
    }
    function stop() {
      window.clearTimeout(hold)
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', cancel)
      window.removeEventListener('touchmove', blockScroll)
      window.removeEventListener('contextmenu', blockMenu)
      cleanup.current = null
      setDrag(null)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', cancel)
    window.addEventListener('touchmove', blockScroll, { passive: false })
    window.addEventListener('contextmenu', blockMenu)
    cleanup.current = stop
  }

  function rowProps(i: number): {
    onPointerDown: (e: PointerEvent<HTMLElement>) => void
    style?: CSSProperties
    'data-dragging'?: boolean
  } {
    let style: CSSProperties | undefined
    if (drag) {
      if (i === drag.from) style = { transform: `translateY(${drag.offset}px)` }
      else if (i > drag.from && i <= drag.to) style = { transform: `translateY(${-drag.shift}px)` }
      else if (i < drag.from && i >= drag.to) style = { transform: `translateY(${drag.shift}px)` }
    }
    return {
      onPointerDown: (e) => onPointerDown(e, i),
      style,
      'data-dragging': drag?.from === i || undefined,
    }
  }

  /** Position a row would have if dropped now. */
  function slotOf(i: number): number {
    if (!drag) return i
    if (i === drag.from) return drag.to
    if (i > drag.from && i <= drag.to) return i - 1
    if (i < drag.from && i >= drag.to) return i + 1
    return i
  }

  return {
    listRef,
    rowProps,
    slotOf,
    dragging: drag !== null,
    /** True for the click the browser fires right after a drop. */
    wasDrag: () => justDragged.current,
  }
}
