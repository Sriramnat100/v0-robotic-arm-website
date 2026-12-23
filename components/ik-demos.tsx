'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import {
  BASE_PARTS,
  DESK,
  FOREARM,
  GRIPPER,
  UPPER_ARM,
  along,
  baseAngle,
  reach,
  wristBend,
  wristTwist,
} from '@/lib/arm-math'

export type DemoKind = 'base' | 'reach' | 'wrist' | 'twist'

// Same colors as the pictures. The panel stays white in dark mode, like the pictures do.
const ORANGE = '#D9540B'
const BLUE = '#1769D2'
const NAVY = '#0C2C53'
const GREEN = '#12805C'
const PINK = '#B0306A'
const GRAY = '#6B7280'
const YELLOW = '#F5A623'
const RED = '#C81E1E'

type Point = { x: number; y: number }
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
// Rounded so the server and the browser print the same numbers. SVG's y points down, ours points up.
const n = (v: number) => Math.round(v * 1000) / 1000 || 0
const degrees = (v: number) => `${(Math.round(v * 10) / 10 || 0).toFixed(1)}°`.replace('-', '−')
const cm = (v: number) => `${(Math.round(v * 10) / 10 || 0).toFixed(1)} cm`.replace('-', '−')

/** A pie slice at (x, y) from angle `from` to `to`, counterclockwise. */
function wedge(x: number, y: number, r: number, from: number, to: number) {
  const [ax, ay] = along(x, y, from, r)
  const [bx, by] = along(x, y, to, r)
  return `M${n(x)} ${n(-y)}L${n(ax)} ${n(-ay)}A${r} ${r} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${to > from ? 0 : 1} ${n(bx)} ${n(-by)}Z`
}

function Line({ a, b, color, w, dash }: { a: readonly number[]; b: readonly number[]; color: string; w: number; dash?: boolean }) {
  return (
    <line
      x1={n(a[0])}
      y1={n(-a[1])}
      x2={n(b[0])}
      y2={n(-b[1])}
      stroke={color}
      strokeWidth={w}
      strokeLinecap={dash ? 'butt' : 'round'}
      strokeDasharray={dash ? '0.9 0.6' : undefined}
    />
  )
}

function Label({ x, y, children, color = NAVY, anchor = 'middle' }: { x: number; y: number; children: ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={n(x)} y={n(-y)} fill={color} fontSize={1.6} fontWeight={600} textAnchor={anchor} className="select-none">
      {children}
    </text>
  )
}

const Dot = ({ at, color }: { at: readonly number[]; color: string }) => (
  <circle cx={n(at[0])} cy={n(-at[1])} r={0.95} fill={color} stroke="white" strokeWidth={0.25} />
)

/** An SVG with one draggable point. Mouse: press anywhere. Touch: grab the handle, so the page still scrolls. */
function DragBoard({
  box,
  at,
  onMove,
  label,
  valueText,
  children,
}: {
  box: [left: number, bottom: number, right: number, top: number]
  at: Point
  onMove: (p: Point) => void
  label: string
  valueText: string
  children: ReactNode
}) {
  const svg = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)
  const [left, bottom, right, top] = box

  function moveTo(e: PointerEvent) {
    const m = svg.current?.getScreenCTM()
    if (!m) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    onMove({ x: clamp(p.x, left + 1, right - 1), y: clamp(-p.y, bottom + 1, top - 1) })
  }
  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[e.key]
    if (!step) return
    e.preventDefault()
    onMove({ x: clamp(at.x + step[0], left + 1, right - 1), y: clamp(at.y + step[1], bottom + 1, top - 1) })
  }
  const stop = () => {
    dragging.current = false
  }

  return (
    <svg
      ref={svg}
      viewBox={`${left} ${-top} ${right - left} ${top - bottom}`}
      className="block h-auto w-full cursor-crosshair"
      onPointerDown={(e) => {
        const onHandle = (e.target as Element).hasAttribute('data-handle')
        if (e.button !== 0 || (e.pointerType === 'touch' && !onHandle)) return
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        moveTo(e)
      }}
      onPointerMove={(e) => dragging.current && moveTo(e)}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      {children}
      <circle
        data-handle
        cx={n(at.x)}
        cy={n(-at.y)}
        r={3}
        fill="transparent"
        style={{ touchAction: 'none' }}
        className="cursor-grab outline-none focus-visible:stroke-[0.3] focus-visible:[stroke:#0C2C53] active:cursor-grabbing"
        tabIndex={0}
        role="slider"
        aria-label={`${label}. Use the arrow keys to move it.`}
        aria-valuenow={n(at.x)}
        aria-valuetext={valueText}
        onKeyDown={onKeyDown}
      />
    </svg>
  )
}

function Slider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="block text-sm text-[#0C2C53]">
      <span className="flex justify-between gap-3">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{`${value}°`.replace('-', '−')}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full cursor-pointer accent-[#1769D2]"
      />
    </label>
  )
}

type Row = [name: string, value: string, color: string]

function Panel({ status, bad, rows, controls, children }: { status: string; bad?: boolean; rows: Row[]; controls?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-white p-3 sm:p-5">
      <p className="min-h-[3rem] text-center text-lg leading-6 font-semibold sm:min-h-0" style={{ color: bad ? RED : GREEN }}>
        {status}
      </p>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1fr_11rem]">
        <div className="min-w-0">{children}</div>
        <div className="space-y-4">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
            {rows.map(([name, value, color]) => (
              <div key={name} style={{ color }}>
                <dt className="text-xs">{name}</dt>
                <dd className="text-xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {controls}
        </div>
      </div>
    </div>
  )
}

/* ---------- Joint 1: from above, forward is up ---------- */

function BaseDemo() {
  const [ball, setBall] = useState<Point>({ x: -10, y: 20 })
  const forward = ball.y
  const left = -ball.x
  const turn = baseAngle(forward, left)
  const side = Math.abs(turn) < 0.05 ? '' : turn > 0 ? ' left' : ' right'

  return (
    <Panel
      status={side ? `Turn the base ${degrees(Math.abs(turn))} to the${side}` : 'Straight ahead, no turn needed'}
      rows={[
        ['Forward', cm(forward), GREEN],
        [left < 0 ? 'Right' : 'Left', cm(Math.abs(left)), PINK],
        ['Base angle', degrees(turn), ORANGE],
      ]}
    >
      <DragBoard
        box={[-27, -6, 27, 29]}
        at={ball}
        label="Ball"
        valueText={`${cm(forward)} forward, ${cm(left)} left`}
        // Stay in front of the arm and within its reach.
        onMove={(p) => {
          const y = Math.max(p.y, 0)
          const d = Math.hypot(p.x, y)
          const k = d < 1e-6 ? 0 : clamp(d, 8, 26) / d
          setBall(k ? { x: p.x * k, y: y * k } : { x: 0, y: 8 })
        }}
      >
        <path d={wedge(0, 0, 7, 90, 90 + turn)} fill={YELLOW} />
        <Line a={[0, 0]} b={[0, forward]} color={GREEN} w={0.5} />
        <Line a={[0, forward]} b={[ball.x, forward]} color={PINK} w={0.5} />
        <Line a={[0, 0]} b={[ball.x, ball.y]} color={BLUE} w={1.6} />
        <circle r={2.6} fill="#C9CDD4" />
        <Dot at={[0, 0]} color={NAVY} />
        <Label x={0} y={-5}>Base</Label>
        <circle cx={n(ball.x)} cy={n(-ball.y)} r={1.5} fill="#D85A30" stroke={NAVY} strokeWidth={0.3} />
      </DragBoard>
    </Panel>
  )
}

/* ---------- Joints 2 + 3, and joint 4 with the gripper added: from the side ---------- */

const REACH = UPPER_ARM + FOREARM
const ROW = 0.1
const STEP = 0.25

/** Everywhere the wrist can go, as one path made of thin rows. Worked out once, in the browser. */
let areaPath: string | null = null
function reachableArea() {
  if (areaPath !== null) return areaPath
  let path = ''
  for (let y = DESK + ROW / 2; y < REACH; y += ROW) {
    const ok = (x: number) => !reach(x, y).problem
    // The exact spot between a and b where reachable flips, so the outline is smooth.
    const edge = (a: number, b: number) => {
      const start = ok(a)
      for (let i = 0; i < 5; i++) {
        const mid = (a + b) / 2
        if (ok(mid) === start) a = mid
        else b = mid
      }
      return (a + b) / 2
    }
    let from: number | null = null
    for (let x = -REACH - STEP; x <= REACH + 2 * STEP; x += STEP) {
      const here = ok(x)
      if (here && from === null) from = edge(x - STEP, x)
      if (!here && from !== null) {
        const to = edge(x - STEP, x)
        // A little taller than a row, so no gaps show between rows.
        path += `M${n(from)} ${n(-y - ROW / 2 - 0.02)}H${n(to)}v${ROW + 0.04}H${n(from)}z`
        from = null
      }
    }
  }
  return (areaPath = path)
}

function SideDemo({ gripper }: { gripper: boolean }) {
  const [wrist, setWrist] = useState<Point>({ x: 14, y: 6 })
  const [angle, setAngle] = useState(90)
  const [area, setArea] = useState('')
  useEffect(() => setArea(reachableArea()), [])

  const { x, y } = wrist
  const pose = reach(x, y)
  const w = wristBend(x, y, pose, angle)
  const problem = gripper ? w.problem : pose.problem
  const { shoulder, elbow } = pose
  const e = along(0, 0, shoulder, UPPER_ARM)
  const forearm = shoulder + elbow - 180
  const tip = along(x, y, -angle, GRIPPER)
  const none = '—'

  return (
    <Panel
      bad={!!problem}
      status={
        problem ??
        (gripper
          ? angle === 90
            ? 'The gripper points straight down'
            : angle === 0
              ? 'The gripper points straight ahead'
              : `The gripper points ${angle}° below flat`
          : pose.otherWay
            ? 'The wrist lands on the target, with the elbow bent the other way'
            : 'The wrist lands on the target')
      }
      rows={
        gripper
          ? [
              ['Shoulder', pose.problem ? none : degrees(shoulder), NAVY],
              ['Elbow', pose.problem ? none : degrees(elbow), NAVY],
              ['Forearm slopes down', pose.problem ? none : degrees(w.slope), BLUE],
              ['Wrist bend', pose.problem ? none : degrees(w.bend), ORANGE],
            ]
          : [
              ['x, how far forward', cm(x), GREEN],
              ['y, how far up', cm(y), PINK],
              ['Straight distance', cm(Math.hypot(x, y)), GRAY],
              ['Elbow angle', problem ? none : degrees(elbow), ORANGE],
              ['Shoulder angle', problem ? none : degrees(shoulder), ORANGE],
            ]
      }
      controls={gripper && <Slider label="Gripper angle" value={angle} min={0} max={90} onChange={setAngle} />}
    >
      <DragBoard
        box={[-27, DESK - 1.5, gripper ? 36 : 28, 27]}
        at={wrist}
        label="Wrist"
        valueText={`${cm(x)} forward, ${cm(y)} up`}
        onMove={setWrist}
      >
        <path d={area} fill="#DCEBFB" />
        <Line a={[-26.5, DESK]} b={[gripper ? 35.5 : 27.5, DESK]} color={GRAY} w={0.35} />
        {BASE_PARTS.map(([l, b, r, t]) => (
          <rect key={l} x={l} y={-t} width={r - l} height={t - b} fill="#C9CDD4" />
        ))}
        <Label x={-4.2} y={-8.5}>Base</Label>

        {!gripper && (
          <>
            <Line a={[0, 0]} b={[x, 0]} color={GREEN} w={0.4} />
            <Line a={[x, 0]} b={[x, y]} color={PINK} w={0.4} />
            <Line a={[0, 0]} b={[x, y]} color={GRAY} w={0.25} dash />
          </>
        )}
        {!pose.problem && (
          <>
            {gripper ? (
              <>
                <path d={wedge(x, y, 5, forearm, -angle)} fill={YELLOW} />
                <Line a={[x, y]} b={along(x, y, forearm, 9)} color={BLUE} w={0.25} dash />
              </>
            ) : (
              // Shade the side under 180°
              <path
                d={elbow > 180 ? wedge(e[0], e[1], 3, forearm, shoulder + 180) : wedge(e[0], e[1], 3, shoulder - 180, forearm)}
                fill={YELLOW}
              />
            )}
            <Line a={[0, 0]} b={e} color={BLUE} w={1.5} />
            <Line a={e} b={[x, y]} color={BLUE} w={1.5} />
            {gripper && (
              <g opacity={w.problem ? 0.35 : 1}>
                <Line a={[x, y]} b={along(x, y, -angle, 8)} color={NAVY} w={1.2} />
                {[-1.6, 1.6].map((s) => {
                  const knuckle = along(...along(x, y, -angle, 8), -angle + 90, s)
                  return (
                    <g key={s}>
                      <Line a={along(x, y, -angle, 8)} b={knuckle} color={NAVY} w={0.9} />
                      <Line a={knuckle} b={along(tip[0], tip[1], -angle + 90, s * 0.7)} color={NAVY} w={0.9} />
                    </g>
                  )
                })}
              </g>
            )}
            <Dot at={e} color={ORANGE} />
            <Label x={e[0]} y={e[1] + 1.7} color={ORANGE}>Elbow</Label>
          </>
        )}
        <Dot at={[0, 0]} color={ORANGE} />
        <Label x={-1.6} y={0.7} color={ORANGE} anchor="end">Shoulder</Label>
        <circle cx={n(x)} cy={n(-y)} r={1.4} fill="white" stroke={NAVY} strokeWidth={0.3} />
        <Dot at={[x, y]} color={problem ? RED : BLUE} />
      </DragBoard>
    </Panel>
  )
}

/* ---------- Joint 5: from above, forward is up ---------- */

function TwistDemo() {
  const [pencil, setPencil] = useState(-30) // which way it points: + is left of forward, − is right
  const [base, setBase] = useState(27)
  const [twisted, setTwisted] = useState(false)
  // Across the pencil. The jaws look the same half a turn around, so keep it between -90 and 90.
  const needed = pencil > 0 ? pencil - 90 : pencil + 90
  const twist = wristTwist(needed, base)
  const jaws = base + (twisted ? twist : 0)
  const good = twisted || Math.abs(twist) < 3

  return (
    <Panel
      bad={!good}
      status={good ? 'Clean pinch across the thin side' : 'The jaws aren’t lined up with the pencil'}
      rows={[
        ['The jaws need', `${needed}°`.replace('-', '−'), GREEN],
        ['Base already turned them', `${base}°`.replace('-', '−'), BLUE],
        ['Wrist twist', `${twist}°`.replace('-', '−'), ORANGE],
      ]}
      controls={
        <>
          <Slider label="Pencil direction" value={pencil} min={-90} max={90} onChange={setPencil} />
          <Slider label="Base turn" value={base} min={-90} max={90} onChange={setBase} />
          <button
            type="button"
            aria-pressed={twisted}
            onClick={() => setTwisted(!twisted)}
            className="w-full cursor-pointer rounded-md bg-[#0C2C53] px-3 py-2 text-sm font-semibold text-white hover:bg-[#1769D2]"
          >
            {twisted ? 'Undo the twist' : 'Twist the wrist'}
          </button>
        </>
      }
    >
      <svg
        viewBox="-14 -11 28 22"
        className="block h-auto w-full"
        role="img"
        aria-label={`Looking down at a pencil and the two gripper jaws, ${good ? 'lined up' : 'not lined up'}`}
      >
        <g transform={`rotate(${-pencil})`}>
          <rect x={-0.6} y={-8} width={1.2} height={16} rx={0.2} fill="#F2C14E" stroke="#A67C1A" strokeWidth={0.12} />
          <path d="M-0.6 -8L0 -9.6L0.6 -8Z" fill="#8A6410" />
        </g>
        {/* The dashed line is the direction the jaws close along. */}
        <g
          style={{ transform: `rotate(${-jaws}deg)`, transformOrigin: '0px 0px' }}
          className="motion-safe:transition-transform motion-safe:duration-300"
        >
          <line y1={-10} y2={10} stroke={good ? GREEN : BLUE} strokeWidth={0.22} strokeDasharray="0.7 0.5" />
          <rect x={-1.7} y={-4.2} width={3.4} height={1.3} rx={0.2} fill={NAVY} />
          <rect x={-1.7} y={2.9} width={3.4} height={1.3} rx={0.2} fill={NAVY} />
        </g>
      </svg>
    </Panel>
  )
}

export function IkDemo({ kind, caption }: { kind: DemoKind; caption: string }) {
  return (
    <figure>
      <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-accent-ink uppercase">Try it</p>
      {kind === 'base' ? <BaseDemo /> : kind === 'twist' ? <TwistDemo /> : <SideDemo gripper={kind === 'wrist'} />}
      <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}
