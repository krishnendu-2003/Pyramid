import { useState, useEffect, useRef, useCallback } from 'react'
import { items } from '../data/items'
import './PyramidCircle.css'

const COUNT = items.length
const RADIUS = 280
const STAGE_CENTER = 320
const DWELL_MS = 1800
const TRAVEL_MS = 1200

function getAngle(index) {
  return (index / COUNT) * 2 * Math.PI - Math.PI / 2
}

function getPositionFromAngle(angle) {
  return {
    x: Math.cos(angle) * RADIUS,
    y: Math.sin(angle) * RADIUS,
  }
}

function getPosition(index) {
  return getPositionFromAngle(getAngle(index))
}

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

export default function PyramidCircle() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [tourIndex, setTourIndex] = useState(0)
  const [userPresent, setUserPresent] = useState(false)
  const [dotPos, setDotPos] = useState(() => getPosition(0))
  const [dotVisible, setDotVisible] = useState(true)

  const tourIndexRef = useRef(0)
  const userPresentRef = useRef(false)

  const highlightIndex = userPresent ? activeIndex : tourIndex
  const active = items[highlightIndex]

  const handleUserEnter = useCallback(() => {
    userPresentRef.current = true
    setUserPresent(true)
    setDotVisible(false)
  }, [])

  const handleUserLeave = useCallback(() => {
    userPresentRef.current = false
    setUserPresent(false)
    setDotVisible(true)
    setDotPos(getPosition(tourIndexRef.current))
  }, [])

  useEffect(() => {
    document.documentElement.addEventListener('mouseenter', handleUserEnter)
    document.documentElement.addEventListener('mouseleave', handleUserLeave)
    document.documentElement.addEventListener('mousemove', handleUserEnter, { passive: true })

    return () => {
      document.documentElement.removeEventListener('mouseenter', handleUserEnter)
      document.documentElement.removeEventListener('mouseleave', handleUserLeave)
      document.documentElement.removeEventListener('mousemove', handleUserEnter)
    }
  }, [handleUserEnter, handleUserLeave])

  useEffect(() => {
    if (userPresent) return

    let cancelled = false
    let frameId = 0
    let timeoutId = 0

    const runDwell = (idx) => {
      if (cancelled) return
      tourIndexRef.current = idx
      setTourIndex(idx)
      setDotPos(getPosition(idx))

      timeoutId = window.setTimeout(() => {
        if (cancelled || userPresentRef.current) return
        runTravel(idx)
      }, DWELL_MS)
    }

    const runTravel = (fromIdx) => {
      const toIdx = (fromIdx + 1) % COUNT
      const fromAngle = getAngle(fromIdx)
      const arcSpan = (2 * Math.PI) / COUNT
      const start = performance.now()

      const animate = (now) => {
        if (cancelled || userPresentRef.current) return

        const t = smoothstep(Math.min((now - start) / TRAVEL_MS, 1))
        const angle = fromAngle + arcSpan * t
        setDotPos(getPositionFromAngle(angle))

        if (t < 1) {
          frameId = requestAnimationFrame(animate)
        } else {
          runDwell(toIdx)
        }
      }

      frameId = requestAnimationFrame(animate)
    }

    runDwell(tourIndexRef.current)

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
      cancelAnimationFrame(frameId)
    }
  }, [userPresent])

  return (
    <div className="pyramid">
      <div className="pyramid__stage">
        <svg className="pyramid__ring" viewBox="0 0 640 640" aria-hidden="true">
          <circle
            className="pyramid__ring-circle"
            cx={STAGE_CENTER}
            cy={STAGE_CENTER}
            r={RADIUS}
            fill="none"
          />
          <polygon
            className="pyramid__ring-arrow"
            points="320,24 314,36 326,36"
          />
        </svg>

        <div className="pyramid__center" key={active.id}>
          <span className="pyramid__center-id">{active.id}</span>
          <h1 className="pyramid__center-title">{active.label}</h1>
          <p className="pyramid__center-desc">{active.description}</p>
        </div>

        <div className="pyramid__nodes">
          {items.map((item, index) => {
            const { x, y } = getPosition(index)
            const isActive = index === highlightIndex

            return (
              <button
                key={item.id}
                type="button"
                className={`pyramid__node${isActive ? ' pyramid__node--active' : ''}`}
                style={{
                  '--tx': `${x}px`,
                  '--ty': `${y}px`,
                }}
                onMouseEnter={() => {
                  handleUserEnter()
                  setActiveIndex(index)
                }}
                onFocus={() => {
                  handleUserEnter()
                  setActiveIndex(index)
                }}
              >
                <span className="pyramid__node-id">{item.id}</span>
                <span className="pyramid__node-label">{item.label}</span>
              </button>
            )
          })}
        </div>

        <div
          className={`pyramid__tour-dot${dotVisible ? ' pyramid__tour-dot--visible' : ''}`}
          style={{
            '--tx': `${dotPos.x}px`,
            '--ty': `${dotPos.y}px`,
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
