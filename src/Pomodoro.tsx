import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import './pomodoro.css'

const SESSION_SECONDS = 25 * 60

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function Pomodoro() {
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS)
  const [isRunning, setIsRunning] = useState(false)
  const targetTime = useRef<number | null>(null)

  useEffect(() => {
    if (!isRunning) return
    targetTime.current = Date.now() + secondsLeft * 1000

    const interval = window.setInterval(() => {
      if (targetTime.current === null) return
      const next = Math.max(0, Math.ceil((targetTime.current - Date.now()) / 1000))
      setSecondsLeft(next)
      if (next === 0) {
        setIsRunning(false)
        targetTime.current = null
      }
    }, 250)

    return () => window.clearInterval(interval)
  }, [isRunning])

  function reset() {
    setIsRunning(false)
    setSecondsLeft(SESSION_SECONDS)
    targetTime.current = null
  }

  const progress = (SESSION_SECONDS - secondsLeft) / SESSION_SECONDS
  const circumference = 2 * Math.PI * 45
  const state = secondsLeft === 0 ? 'Complete' : isRunning ? 'Focusing' : 'Ready'

  return <section className="timer-page" aria-labelledby="timer-heading">
    <div className="timer-intro">
      <span className="timer-kicker"><span /> FOCUS, THEN FLOW</span>
      <h1 id="timer-heading">Make time for<br /><em>what matters.</em></h1>
      <p>A quiet twenty-five minutes for the work in front of you. Everything else can wait.</p>
    </div>

    <div className="timer-card">
      <div className="timer-card-head">
        <div><span className="eyebrow">FOCUS SESSION</span><h2>Pomodoro timer</h2></div>
        <span className={`timer-state ${isRunning ? 'running' : ''}`}><span />{state}</span>
      </div>

      <div className="timer-dial">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className="timer-track" cx="50" cy="50" r="45" />
          <circle className="timer-progress" cx="50" cy="50" r="45" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)} />
        </svg>
        <div className="timer-time" role="timer" aria-label={`${Math.floor(secondsLeft / 60)} minutes and ${secondsLeft % 60} seconds remaining`}>
          <strong>{formatTime(secondsLeft)}</strong>
          <span>MINUTES REMAINING</span>
        </div>
      </div>

      <div className="timer-actions">
        <button className="timer-primary" onClick={() => setIsRunning(true)} disabled={isRunning || secondsLeft === 0}><Play size={15} fill="currentColor" />Start</button>
        <button onClick={() => setIsRunning(false)} disabled={!isRunning}><Pause size={15} fill="currentColor" />Pause</button>
        <button onClick={reset}><RotateCcw size={15} />Reset</button>
      </div>
      <p className="timer-note">One task. No distractions. You’ve got this.</p>
    </div>
  </section>
}
