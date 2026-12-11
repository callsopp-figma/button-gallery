import { useState } from 'react'

function gearPath(teeth: number, inner: number, outer: number) {
  return Array.from({ length: teeth * 4 }, (_, i) => {
    const radius = i % 4 === 1 || i % 4 === 2 ? outer : inner
    const angle = (i / (teeth * 4)) * Math.PI * 2
    return `${i ? 'L' : 'M'}${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`
  }).join(' ') + 'Z'
}

const cog = gearPath(14, 40, 47)
const plate = 'M154 37H446L480 52L511 84V122L480 154L446 169H154L120 154L89 122V84L120 52Z'
const face = 'M165 58H435L469 70L489 91V115L469 136L435 148H165L131 136L111 115V91L131 70Z'
const inset = 'M170 66H430L464 77L480 94V112L464 129L430 140H170L136 129L120 112V94L136 77Z'

function Screw({ x, y, angle = -35 }: { x: number; y: number; angle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <circle cy="1" r="8" fill="#170e09" />
      <circle r="6.5" fill="url(#brass)" stroke="#9a713d" strokeWidth=".8" />
      <path d="M-4 0H4" stroke="#1a1009" strokeWidth="2" strokeLinecap="round" />
      <path d="M-3.6 1.25H3.6" stroke="#deb478" strokeWidth=".65" />
    </g>
  )
}

function Mechanism({ engaged }: { engaged: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 206" className="block w-full overflow-visible">
      <defs>
        <linearGradient id="brass" x2=".16" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#6e4223" /><stop offset=".16" stopColor="#c99253" />
          <stop offset=".29" stopColor="#e3bd7d" /><stop offset=".48" stopColor="#916137" />
          <stop offset=".72" stopColor="#5c361d" /><stop offset=".9" stopColor="#a4703f" /><stop offset="1" stopColor="#422717" />
        </linearGradient>
        <linearGradient id="edge" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#f7dca0" /><stop offset=".29" stopColor="#91663e" /><stop offset=".52" stopColor="#e5b879" />
          <stop offset=".76" stopColor="#432818" /><stop offset="1" stopColor="#c48a52" />
        </linearGradient>
        <linearGradient id="iron" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#64442b" /><stop offset=".24" stopColor="#352217" />
          <stop offset=".57" stopColor="#1d140f" /><stop offset="1" stopColor="#4a2e1e" />
        </linearGradient>
        <radialGradient id="enamel" cx=".5" cy=".36" r=".64" gradientTransform="translate(0 .15) scale(1 .7)">
          <stop stopColor={engaged ? '#533012' : '#35261b'} /><stop offset="1" stopColor="#18100c" />
        </radialGradient>
        <pattern id="knurl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V4" stroke="#250f06" strokeOpacity=".45" strokeWidth="2" />
          <path d="M2 0V4" stroke="#ffd69a" strokeOpacity=".22" />
        </pattern>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="hardware-shadow" x="-20%" y="-40%" width="140%" height="200%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#000" floodOpacity=".8" />
        </filter>
      </defs>
      <g filter="url(#hardware-shadow)">
        <path d="M76 71H524L558 88V118L524 135H76L42 118V88Z" fill="url(#iron)" stroke="#946138" strokeWidth="2" />
        {[71, 529].map((x, i) => (
          <g key={x} transform={`translate(${x} 103)`}>
            <g className="transition-transform duration-500" style={{ transform: `rotate(${engaged ? (i ? -52 : 52) : i ? 10 : 0}deg)` }}>
              <path d={cog} transform="translate(0 4)" fill="#2c190e" stroke="#1a100a" strokeWidth="3" />
              <path d={cog} fill="url(#brass)" stroke="#b2814c" strokeWidth="1.2" />
              <path d={cog} fill="url(#knurl)" />
              <circle r="34" fill="url(#iron)" stroke="url(#edge)" strokeWidth="2" />
              <circle r="28" fill="url(#brass)" stroke="#20130b" strokeWidth="1.5" />
              {Array.from({ length: 6 }, (_, n) => (
                <ellipse key={n} cy="-21" rx="3.6" ry="5.5" fill="#251810" stroke="#b78c56" strokeWidth=".6" transform={`rotate(${n * 60})`} />
              ))}
              <circle r="12" fill="url(#iron)" stroke="url(#edge)" />
            </g>
            <Screw x={0} y={0} angle={i ? 30 : -30} />
          </g>
        ))}
        <path d={plate} transform="translate(0 7)" fill="#311c11" stroke="#69442b" strokeWidth="2" />
        <path d={plate} fill="url(#iron)" stroke="#1a0f09" strokeWidth="8" strokeLinejoin="round" />
        <path d={plate} fill="url(#brass)" stroke="url(#edge)" strokeWidth="2" strokeLinejoin="round" />
        <path d={plate} fill="#fff" filter="url(#grain)" opacity=".19" className="mix-blend-overlay" />
        <path d={plate} transform="translate(9 7) scale(.97 .932)" fill="none" stroke="#422716" strokeWidth="1.5" />
        <path d={plate} transform="translate(11 8.5) scale(.963 .917)" fill="none" stroke="#f0bd7b" strokeOpacity=".43" />
        <path d={face} transform="translate(0 3)" fill="#150d09" stroke="#25170e" strokeWidth="6" />
        <g className="transition-transform duration-150 group-hover:-translate-y-px group-active:translate-y-[3px]">
          <path d={face} fill="url(#iron)" stroke="url(#edge)" strokeWidth="2.4" />
          <path d={inset} fill="url(#enamel)" stroke="#a57547" strokeWidth=".85" />
          <path d={inset} fill="#fff" filter="url(#grain)" opacity=".12" className="mix-blend-overlay" />
          {[0, 1].map((side) => (
            <g key={side} transform={side ? 'translate(600 0) scale(-1 1)' : undefined} fill="none" stroke="#a97847" strokeWidth=".9">
              <path d="M181 75H164L142 83L127 98V108L142 123L164 131H181" />
              <path d="M166 82Q154 81 148 92T134 103Q142 104 148 114T166 124M145 103l8-7 8 7-8 7Z" />
              <circle cx="169" cy="103" r="2" fill="#ad7a48" />
            </g>
          ))}
        </g>
        <Screw x={151} y={50} /><Screw x={449} y={50} angle={32} />
        <Screw x={151} y={156} angle={25} /><Screw x={449} y={156} angle={-68} />
        <path d="M255 48H290L300 44L310 48H345M255 158H290L300 162L310 158H345" fill="none" stroke="#4a2b18" />
        <path d="M267 49H287M313 49H333M267 157H287M313 157H333" stroke="#f1c48a" strokeOpacity=".55" />
      </g>
    </svg>
  )
}

export default function Ignition() {
  const [engaged, setEngaged] = useState(false)

  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#100d0b] px-5 py-5 sm:px-10 sm:py-8 lg:px-16 lg:py-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_46%,#302117_0%,#17110d_48%,#0e0b0a_88%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#b6834d0d_1px,transparent_1px),linear-gradient(90deg,#b6834d0d_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_88%)]" />
      <div className="relative mx-auto flex w-full max-w-[1500px] flex-1 flex-col border border-[#6d4c2f]/60">
        {['-top-px -left-px', '-top-px -right-px rotate-90', '-bottom-px -right-px rotate-180', '-bottom-px -left-px -rotate-90'].map((corner) => (
          <span aria-hidden="true" key={corner} className={`pointer-events-none absolute size-4 border-t border-l border-[#c39259] ${corner}`} />
        ))}
        <header className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-[#6d4c2f]/60 px-4 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-3">
            <svg aria-hidden="true" viewBox="-52 -52 104 104" className="size-8 text-[#c7965c]">
              <path d={gearPath(10, 34, 45)} stroke="currentColor" strokeWidth="4" fill="none" />
              <circle r="23" stroke="currentColor" strokeWidth="3" fill="none" /><path d="M0-15L10 11H-10Z" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
            <span className="font-engraved text-[15px] font-bold tracking-[.16em] text-[#e1c397]">Aetherworks</span>
          </div>
          <span className="font-mono text-sm uppercase tracking-[.12em] text-[#bd9b78]">Instrument Series <span className="ml-1 text-[#e2b77c]">/ No. 01</span></span>
        </header>

        <section aria-labelledby="switch-title" className="flex flex-1 flex-col items-center justify-center px-3 pt-12 pb-12 text-center sm:px-8 sm:pt-16 sm:pb-16">
          <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[.19em] text-[#d1a873] sm:gap-4">
            <span aria-hidden="true" className="h-px w-6 bg-[#9d7248] sm:w-10" />
            Mechanical Controls
            <span aria-hidden="true" className="h-px w-6 bg-[#9d7248] sm:w-10" />
          </div>
          <h1 id="switch-title" className="mt-4 font-display text-[clamp(2.35rem,6vw,5.4rem)] leading-[1.05] font-medium tracking-[-.045em] text-[#f3e4cb]">The Ignition Switch</h1>
          <p className="mt-5 text-[15px] leading-6 text-[#c1a68c]">A brass actuator for the steam-driven age.</p>

          <div className="relative mt-8 flex w-full max-w-[1030px] items-center justify-center sm:mt-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[#9e7344]/40" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-[-16px] left-1/2 border-l border-dashed border-[#9e7344]/35" />
            <div aria-hidden="true" className="absolute left-0 z-10 hidden -translate-y-6 text-left font-mono text-sm tracking-[.1em] text-[#c7a57e] lg:block">01 <span className="ml-1 text-[#a7825d]">/</span> BRASS</div>
            <div aria-hidden="true" className="absolute right-0 z-10 hidden -translate-y-6 text-right font-mono text-sm tracking-[.1em] text-[#c7a57e] lg:block">02 <span className="ml-1 text-[#a7825d]">/</span> ACTUATOR</div>
            <div aria-hidden="true" className={`pointer-events-none absolute h-[80%] w-[67%] rounded-[50%] transition-opacity duration-500 ${engaged ? 'bg-[radial-gradient(ellipse,#a252273f,transparent_70%)] opacity-100' : 'opacity-0'}`} />
            <button
              type="button"
              aria-label="Engage ignition"
              aria-pressed={engaged}
              onClick={() => setEngaged((value) => !value)}
              className="group relative block w-full max-w-[620px] cursor-pointer rounded-[36%] text-[#ffdf9c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdf9c]"
            >
              <Mechanism engaged={engaged} />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[.2em] transition-transform duration-150 group-hover:-translate-y-px group-active:translate-y-[3px]">
                <svg viewBox="0 0 64 10" className="w-[9%] text-[#c48b4f]"><path d="M0 5h25m14 0h25M32 1l4 4-4 4-4-4Z" fill="none" stroke="currentColor" /></svg>
                <span className={`font-engraved text-[clamp(1rem,4.3vw,2.5rem)] leading-tight font-bold tracking-[.14em] [text-shadow:0_2px_2px_#100704] ${engaged ? 'text-[#ffe8b5]' : 'text-[#f0cd8c]'}`}>{engaged ? 'Engaged' : 'Ignite'}</span>
              </span>
            </button>
          </div>

          <div role="status" className="relative mt-7 inline-flex min-h-10 items-center gap-3 border border-[#775336] bg-[#17100d] px-4 py-2 font-mono text-sm uppercase tracking-[.12em] text-[#d5b18a] sm:mt-9">
            <span aria-hidden="true" className={`size-2 rounded-full ring-2 ring-[#56351e] ${engaged ? 'bg-[#ffc16e] shadow-[0_0_12px_#ff9c37]' : 'bg-[#ac7138]'}`} />
            {engaged ? 'Ignition engaged' : 'Standing by'}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#6d4c2f]/60 px-4 py-4 font-mono text-sm uppercase tracking-[.1em] text-[#bd9b78] sm:px-7">
          <a href="../" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#f3e4cb] focus-visible:outline-[#ffdf9c]">Back to Button Gallery</a>
          <span className="text-[#caa680]">Press to {engaged ? 'reset' : 'ignite'}</span>
        </footer>
      </div>
    </main>
  )
}
