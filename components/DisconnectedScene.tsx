'use client'

import type { PointerEvent } from 'react'

export default function DisconnectedScene() {
  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = event.currentTarget
    const box = node.getBoundingClientRect()
    node.style.setProperty('--camera-x', ((event.clientX - box.left) / box.width * 6 - 3).toFixed(2) + 'deg')
    node.style.setProperty('--camera-y', (2 - (event.clientY - box.top) / box.height * 4).toFixed(2) + 'deg')
  }
  return <figure className="missing-scene" aria-hidden="true" onPointerMove={move} onPointerLeave={event => {
    event.currentTarget.style.removeProperty('--camera-x')
    event.currentTarget.style.removeProperty('--camera-y')
  }}>
    <div className="missing-depth">
      <img alt="" width="1320" height="880" src="/media/disconnected-1320.webp"
        srcSet="/media/disconnected-660.webp 660w, /media/disconnected-1320.webp 1320w"
        sizes="(max-width: 760px) 95vw, (max-width: 1440px) 54vw, 740px" fetchPriority="high"/>
    </div>
  </figure>
}

