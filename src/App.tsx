import { useEffect, useMemo, useState } from "react";

type TimerMode = "focus" | "short" | "long";

const MODES: Record<TimerMode, { label: string; minutes: number }> = {
  focus: { label: "Focus", minutes: 25 },
  short: { label: "Short break", minutes: 5 },
  long: { label: "Long break", minutes: 15 },
};

const PlayIcon = ({ paused = false }: { paused?: boolean }) =>
  paused ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M6.5 4.5h4v15h-4zm7 0h4v15h-4z" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="m8 5 11 7-11 7V5Z" />
    </svg>
  );

const ResetIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-[18px] w-[18px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4.9 7.5A8 8 0 1 1 4 13" />
    <path d="M4.9 3.5v4h4" />
  </svg>
);

const SkipIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-[18px] w-[18px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m5 6 9 6-9 6V6Z" />
    <path d="M18 6v12" />
  </svg>
);

export default function App() {
  const [mode, setMode] = useState<TimerMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.minutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState(2);
  const [task, setTask] = useState("Design landing page");

  const duration = MODES[mode].minutes * 60;
  const progress = (duration - secondsLeft) / duration;
  const circumference = 2 * Math.PI * 134;
  const displayTime = useMemo(() => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, [secondsLeft]);

  const switchMode = (nextMode: TimerMode) => {
    setMode(nextMode);
    setSecondsLeft(MODES[nextMode].minutes * 60);
    setIsRunning(false);
  };

  const finishSession = () => {
    setIsRunning(false);
    if (mode === "focus") {
      const nextCompleted = completed + 1;
      setCompleted(nextCompleted);
      switchMode(nextCompleted % 4 === 0 ? "long" : "short");
    } else {
      switchMode("focus");
    }
  };

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(interval);
          window.setTimeout(finishSession, 0);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  });

  useEffect(() => {
    document.title = `${displayTime} — ${MODES[mode].label}`;
  }, [displayTime, mode]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f1eb] text-[#252c28]">
      <div className="pointer-events-none absolute -left-32 top-36 h-80 w-80 rounded-full bg-[#dce8dc]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-12 h-96 w-96 rounded-full bg-[#e8ddcc]/70 blur-3xl" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 sm:px-10 lg:px-12">
        <a href="#" className="flex items-center gap-3" aria-label="Tempo home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#294f3a] text-white shadow-sm">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M12 7v5l3 2" />
              <circle cx="12" cy="12" r="8" />
              <path d="M9 2h6" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-[-0.04em]">tempo</span>
        </a>

        <div className="flex items-center gap-3 text-sm font-semibold text-[#68726c]">
          <span className="hidden sm:inline">Today</span>
          <span className="rounded-full border border-[#d9d9d1] bg-white/60 px-3.5 py-2 text-[#294f3a]">
            {completed} sessions
          </span>
        </div>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-10 pt-5 sm:px-8 sm:pt-8">
        <div className="mb-8 flex rounded-full border border-white/70 bg-white/55 p-1.5 shadow-[0_8px_30px_rgba(46,56,49,0.06)] backdrop-blur-md">
          {(Object.keys(MODES) as TimerMode[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => switchMode(item)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all sm:px-6 ${
                mode === item
                  ? "bg-[#294f3a] text-white shadow-sm"
                  : "text-[#778079] hover:bg-white/70 hover:text-[#294f3a]"
              }`}
            >
              {MODES[item].label}
            </button>
          ))}
        </div>

        <div className="relative grid h-[310px] w-[310px] place-items-center sm:h-[350px] sm:w-[350px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 300 300"
            className="absolute inset-0 h-full w-full -rotate-90 drop-shadow-[0_18px_40px_rgba(42,58,48,0.08)]"
          >
            <circle
              cx="150"
              cy="150"
              r="134"
              fill="rgba(255,255,255,.52)"
              stroke="#dedfd8"
              strokeWidth="2"
            />
            <circle
              cx="150"
              cy="150"
              r="134"
              fill="none"
              stroke="#294f3a"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              className="transition-[stroke-dashoffset] duration-500"
            />
          </svg>

          <div className="relative flex flex-col items-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#7c857e]">
              {isRunning
                ? "Stay focused"
                : mode === "focus"
                  ? "Ready when you are"
                  : "Take a breath"}
            </p>
            <p className="tabular-nums text-[76px] font-semibold leading-none tracking-[-0.075em] text-[#22352a] sm:text-[88px]">
              {displayTime}
            </p>
            <p className="mt-4 text-sm font-medium text-[#929991]">
              {mode === "focus" ? "Focus session" : "Recharge session"}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              setSecondsLeft(duration);
            }}
            aria-label="Reset timer"
            className="grid h-12 w-12 place-items-center rounded-full border border-[#d8d8d0] bg-white/60 text-[#68726c] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#294f3a]"
          >
            <ResetIcon />
          </button>
          <button
            type="button"
            onClick={() => setIsRunning((value) => !value)}
            className="flex h-14 min-w-40 items-center justify-center gap-2.5 rounded-full bg-[#294f3a] px-8 text-sm font-bold text-white shadow-[0_12px_25px_rgba(41,79,58,0.22)] transition hover:-translate-y-0.5 hover:bg-[#203f2f] active:translate-y-0"
          >
            <PlayIcon paused={isRunning} />
            {isRunning ? "Pause" : "Start focus"}
          </button>
          <button
            type="button"
            onClick={finishSession}
            aria-label="Skip session"
            className="grid h-12 w-12 place-items-center rounded-full border border-[#d8d8d0] bg-white/60 text-[#68726c] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#294f3a]"
          >
            <SkipIcon />
          </button>
        </div>

        <div className="mt-12 w-full max-w-md rounded-3xl border border-white/80 bg-white/55 p-5 shadow-[0_16px_40px_rgba(49,58,51,0.07)] backdrop-blur-md sm:p-6">
          <div className="flex items-center justify-between gap-5">
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#929991]">
                Focusing on
              </p>
              <input
                aria-label="Current focus task"
                value={task}
                onChange={(event) => setTask(event.target.value)}
                className="w-full border-none bg-transparent text-base font-semibold text-[#2e3732] outline-none placeholder:text-[#a2a8a3]"
                placeholder="What are you working on?"
              />
            </div>
            <div
              className="flex shrink-0 items-center gap-1.5"
              aria-label={`${completed % 4} of 4 sessions complete`}
            >
              {[0, 1, 2, 3].map((item) => (
                <span
                  key={item}
                  className={`h-2.5 w-2.5 rounded-full ${
                    item < completed % 4 ? "bg-[#294f3a]" : "bg-[#d8d9d3]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-medium text-[#89918b]">
          One task. One timer. Make it count.
        </p>
      </section>
    </main>
  );
}
