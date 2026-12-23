import type { Metadata } from 'next'
import Link from 'next/link'
import { LoopVideo } from '@/components/loop-video'
import { PhaseBanner, SiteFooter, SiteHeader, Stamp, VanSlots, eyebrow } from '@/components/site'
import {
  brainLessons,
  brains,
  buildLog,
  deskCheck,
  deskOrganizer,
  faceTracker,
  fieldNotes,
  ikSummary,
  learningSteps,
  phase,
  projects,
  showtime,
  specs,
  updated,
  updates,
  vanLog,
  vanTodo,
} from '../content'

export const metadata: Metadata = {
  title: 'The SO-101 Log',
  description: 'Every update on my SO-101 robot arm project, newest first.',
}

/* ---------- small pieces ---------- */

function FlowNode({ tag, title, sub, accent }: { tag: string; title: string; sub: string; accent?: boolean }) {
  return (
    <div className={`rounded-lg border bg-background p-4 ${accent ? 'border-accent' : 'border-border'}`}>
      <p className={eyebrow}>{tag}</p>
      <p className="mt-2 font-semibold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
    </div>
  )
}

function FlowArrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1 md:flex-col md:gap-1 md:px-1 md:py-0">
      <span className="font-mono text-[11px] whitespace-nowrap text-muted-foreground">{label}</span>
      <span aria-hidden className="font-mono text-accent-ink">
        <span className="md:hidden">↓</span>
        <span className="hidden md:inline">→</span>
      </span>
    </div>
  )
}

function Dateline({ items }: { items: { date: string; text: string }[] }) {
  return (
    <div>
      <h3 className={eyebrow}>Dateline</h3>
      <ol className="mt-3 space-y-3 border-l border-border pl-4">
        {items.map((it) => (
          <li key={it.date + it.text}>
            <p className="font-mono text-[11px] text-accent-ink">{it.date}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-pretty">{it.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function FieldNotes({ update }: { update: number }) {
  const notes = fieldNotes.filter((f) => f.update === update)
  if (notes.length === 0) return null
  return (
    <div className="rounded-lg border border-foreground/80 p-4">
      <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase">
        Field note{notes.length > 1 ? 's' : ''} <span className="text-muted-foreground">· where I got stuck</span>
      </h3>
      <ul className="mt-3 divide-y divide-border">
        {notes.map((n) => (
          <li key={n.title} className="py-3 first:pt-0 last:pb-0">
            <p className="font-serif font-semibold text-pretty">{n.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">{n.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SubHead({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={`font-serif text-2xl font-semibold tracking-tight text-balance sm:text-3xl ${className}`}>
      {children}
    </h3>
  )
}

const lede =
  'text-lg leading-relaxed text-pretty first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:font-semibold first-letter:text-accent-ink'
const para = 'text-lg leading-relaxed text-pretty'
const caption = 'mt-2 font-mono text-xs leading-relaxed text-muted-foreground'

/* One newspaper article per update. Ends with a pointer to the next-older update. */
function Article({
  n,
  aside,
  wide,
  children,
}: {
  n: number
  aside?: React.ReactNode
  wide?: React.ReactNode
  children: React.ReactNode
}) {
  const u = updates.find((x) => x.n === n)!
  const older = updates.find((x) => x.n === n - 1)
  return (
    <article
      id={u.id}
      aria-labelledby={`${u.id}-title`}
      className="scroll-mt-20 border-t-4 border-double border-foreground pt-8 pb-14 sm:pb-16"
    >
      <header>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-mono text-xs font-medium tracking-[0.16em] text-accent-ink uppercase">Update {u.n}</span>
          <span className="text-muted-foreground" aria-hidden>
            ·
          </span>
          <span className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">{u.dates}</span>
          <Stamp status={u.status} />
        </div>
        <h2
          id={`${u.id}-title`}
          className="mt-4 max-w-4xl font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          {u.headline}
        </h2>
        <p className="mt-4 max-w-3xl font-serif text-xl leading-snug text-pretty text-muted-foreground italic sm:text-2xl">
          {u.dek}
        </p>
      </header>

      <div className={`mt-10 grid gap-10 ${aside ? 'lg:grid-cols-12' : ''}`}>
        <div className={`min-w-0 space-y-8 ${aside ? 'lg:col-span-8' : ''}`}>{children}</div>
        {aside && (
          <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-border lg:pl-8">{aside}</aside>
        )}
      </div>

      {wide && <div className="mt-12 space-y-10">{wide}</div>}

      <div className="mt-12 border-t border-border pt-4">
        {older ? (
          <Link href={`#${older.id}`} className="group inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={eyebrow}>Older ↓ Update {older.n}</span>
            <span className="font-serif text-lg font-semibold group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
              {older.headline}
            </span>
          </Link>
        ) : (
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={eyebrow}>That’s the beginning.</span>
            <Link
              href="/"
              className="font-serif text-lg font-semibold underline decoration-accent underline-offset-4 hover:text-accent-ink"
            >
              Back to the front page
            </Link>
          </p>
        )}
      </div>
    </article>
  )
}

/* ---------- page ---------- */

export default function LogPage() {
  const u5 = updates.find((u) => u.n === 5)!

  return (
    <div className="min-h-screen">
      <PhaseBanner />
      <SiteHeader
        links={[
          { href: '/', label: '← Front page' },
          { href: '#update-4', label: 'Update 4' },
          { href: '#update-3', label: 'Update 3' },
          { href: '#update-2', label: 'Update 2' },
          { href: '#update-1', label: 'Update 1' },
        ]}
      />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Masthead */}
        <div className="pt-10 pb-8 text-center sm:pt-14">
          <p className={eyebrow}>{phase.name} · Vol. 1</p>
          <h1 className="mt-2 font-serif text-5xl leading-none font-semibold tracking-tight sm:text-7xl">
            The SO-101 Log
          </h1>
          <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            Newest first · updated {updated}
          </p>
        </div>

        {/* Update 5: up next */}
        <section
          id={u5.id}
          aria-label={`Update 5, up next: ${u5.headline}`}
          className="mb-10 scroll-mt-20 rounded-xl border-2 border-dashed border-muted-foreground/50 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">Update 5</span>
            <Stamp status="next" />
          </div>
          <p className="mt-2 font-serif text-2xl font-semibold text-balance">{u5.headline}</p>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
            {deskOrganizer.body}
          </p>
        </section>

        {/* ---------- Update 4 ---------- */}
        <Article n={4}>
          <p className={`max-w-3xl ${lede}`}>{ikSummary.lede}</p>

          <figure>
            <div className="rounded-xl border border-border bg-white p-3 sm:p-6">
              <img
                src="/media/ik/six-joints.png"
                alt="Side view of the SO-101 with its six joints numbered and labeled"
                width={1031}
                height={426}
                className="mx-auto h-auto w-full max-w-4xl"
                loading="lazy"
              />
            </div>
            <figcaption className={caption}>{ikSummary.status}</figcaption>
          </figure>

          <Link
            href="/ik"
            className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-accent bg-card p-5 hover:bg-accent/10"
          >
            <span>
              <span className={eyebrow}>Inverse kinematics</span>
              <span className="mt-1 block font-serif text-xl font-semibold text-pretty">
                How every joint gets its angle, in pictures
              </span>
            </span>
            <span className="font-mono text-sm text-accent-ink group-hover:underline group-hover:underline-offset-4">
              See the math →
            </span>
          </Link>
        </Article>

        {/* ---------- Update 3 ---------- */}
        <Article
          n={3}
          aside={
            <>
              <Dateline items={vanLog} />
              <FieldNotes update={3} />
            </>
          }
          wide={
            <>
              {/* Desk check */}
              <figure className="rounded-xl border border-border bg-card p-5 sm:p-8">
                <figcaption>
                  <p className={eyebrow}>Desk check · 30k-step policy</p>
                  <p className="mt-2 font-serif text-2xl font-semibold tracking-tight">
                    How far off are its predicted joint angles?
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Average error in degrees over one 100-step prediction. Lower is better. “Doing nothing” predicts
                    the arm stays still.
                  </p>
                </figcaption>
                <div className="mt-8 space-y-7">
                  {deskCheck.map((g) => (
                    <div key={g.group}>
                      <p className="text-sm font-medium">{g.group}</p>
                      <div className="mt-3 space-y-2">
                        {g.bars.map((b) => (
                          <div key={b.label} className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3">
                            <span className="font-mono text-[11px] text-muted-foreground">{b.label}</span>
                            <div className="h-6">
                              <div
                                className={`h-full rounded-[3px] ${b.primary ? 'bg-accent' : 'bg-bar-muted'}`}
                                style={{ width: `${(b.value / 26) * 100}%` }}
                              />
                            </div>
                            <span className="text-right font-mono text-sm tabular-nums">{b.display}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                  <p className="text-sm leading-relaxed text-pretty">
                    <span className="font-semibold">It memorized more than it generalized.</span>{' '}
                    <span className="text-muted-foreground">
                      Close to perfect on demos it trained on, and about 4× worse on one it never saw.
                    </span>
                  </p>
                  <p className="text-sm leading-relaxed text-pretty">
                    <span className="font-semibold">Training longer didn’t fix it.</span>{' '}
                    <span className="text-muted-foreground">
                      On the unseen demo: 14.8° at 10k steps, 14.1° at 20k, 14.1° at 30k.
                    </span>
                  </p>
                </div>
              </figure>

              {/* Robot brains */}
              <div className="space-y-6">
                <div className="max-w-3xl">
                  <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">Part two</p>
                  <SubHead className="mt-2">Then I tried writing the brain myself</SubHead>
                  <p className="mt-3 text-lg leading-relaxed text-pretty text-muted-foreground">
                    Running a training command taught me commands, not ideas. So I turned it into a game: I write a
                    brain, a Python class that gets the arm’s joint angles and returns where to move next, and a
                    grader tests it in MuJoCo on 5 demos it never saw.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-5">
                    <p className="font-mono text-xs text-accent-ink">Quiz</p>
                    <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                      The brain watches my real demo frame by frame and guesses my next move. Score: average miss in
                      degrees.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border p-5">
                    <p className="font-mono text-xs text-accent-ink">Solo run</p>
                    <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                      The brain drives a sim arm alone. A van counts if it grabs within 3 cm of it and lets go within 6
                      cm of where I dropped it.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[38rem] text-left text-sm">
                    <caption className="sr-only">Scoreboard for every brain so far</caption>
                    <thead className="bg-card">
                      <tr className={`${eyebrow} whitespace-nowrap`}>
                        <th scope="col" className="px-4 py-3 font-normal">
                          Lvl
                        </th>
                        <th scope="col" className="py-3 pr-4 font-normal">
                          Brain
                        </th>
                        <th scope="col" className="py-3 pr-4 font-normal">
                          Vans in box
                        </th>
                        <th scope="col" className="py-3 pr-4 text-right font-normal">
                          Quiz miss
                        </th>
                        <th scope="col" className="py-3 pr-4 text-right font-normal">
                          Solo miss
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {brains.map((b) => (
                        <tr key={b.level} className={b.vans === null ? 'text-muted-foreground' : ''}>
                          <td className="px-4 py-4 align-top font-mono text-accent-ink">{b.level}</td>
                          <th scope="row" className="py-4 pr-4 align-top font-normal">
                            <span className="block font-semibold text-foreground">{b.name}</span>
                            <span className="mt-0.5 block text-muted-foreground">{b.idea}</span>
                          </th>
                          <td className="py-4 pr-4 align-top whitespace-nowrap">
                            {b.vans === null ? <Stamp status="in-progress" /> : <VanSlots n={b.vans} />}
                          </td>
                          <td className="py-4 pr-4 text-right align-top font-mono tabular-nums">
                            {b.quiz === null ? '—' : `${b.quiz.toFixed(1)}°`}
                          </td>
                          <td className="py-4 pr-4 text-right align-top font-mono tabular-nums">
                            {b.solo === null ? '—' : `${b.solo.toFixed(1)}°`}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <Link
                  href="/brains"
                  className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-accent bg-card p-5 hover:bg-accent/10"
                >
                  <span>
                    <span className={eyebrow}>My notes</span>
                    <span className="mt-1 block font-serif text-xl font-semibold text-pretty">
                      How every brain works, with the code
                    </span>
                  </span>
                  <span className="font-mono text-sm text-accent-ink group-hover:underline group-hover:underline-offset-4">
                    Read the notes →
                  </span>
                </Link>

                <figure>
                  <div className="overflow-hidden rounded-xl border border-border bg-black">
                    <LoopVideo
                      src="/media/brain-lookup.mp4"
                      poster="/media/brain-lookup-poster.jpg"
                      label="Side by side: the real arm doing a demo, and the Lookup brain driving a simulated arm"
                      className="block aspect-[32/9] w-full object-cover"
                    />
                  </div>
                  <figcaption className={caption}>
                    Left: my real demo. Right: the Lookup brain driving the sim arm alone at the same spot. It closes
                    the gripper 5.5 cm from the van, so this one is a miss.
                  </figcaption>
                </figure>

                <div className="grid gap-8 sm:grid-cols-2">
                  {brainLessons.map((l) => (
                    <div key={l.title} className="border-l-2 border-accent pl-4">
                      <h4 className="font-serif text-lg font-semibold text-pretty">{l.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">{l.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Still to do */}
              <div className="rounded-xl border border-dashed border-accent p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Stamp status="in-progress" />
                  <p className={eyebrow}>Still to do before Update 3 is done</p>
                </div>
                <ol className="mt-5 grid gap-6 md:grid-cols-2">
                  {vanTodo.map((t, i) => (
                    <li key={t.title}>
                      <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')}</p>
                      <p className="mt-1 font-semibold">{t.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">{t.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          }
        >
          <p className={lede}>
            The task: pick up a toy van and drop it in a box. Instead of programming the motion, I show the arm how to
            do it 50 times and train a policy to copy me. Then I check what it actually learned.
          </p>

          <figure>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <LoopVideo
                src="/media/demo-van.mp4"
                poster="/media/demo-van-poster.jpg"
                label="The follower arm picks up a toy van and drops it into a white box"
                className="block aspect-[1000/562] w-full object-cover"
              />
            </div>
            <figcaption className={caption}>
              Demo 41 of 50, real time. I move the leader arm off camera and the follower copies me. All 50 demos
              look like this.
            </figcaption>
          </figure>

          <ol className="grid gap-4 md:grid-cols-3">
            {learningSteps.map((s) => (
              <li key={s.n} className="rounded-xl border border-border p-5">
                <p className="font-mono text-xs text-accent-ink">Step {s.n}</p>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>

          <figure>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {[1, 2, 3, 4, 5].map((i) => (
                <li key={i}>
                  <img
                    src={`/media/spot-${i}.jpg`}
                    alt={`Starting position ${i} of the toy van on the table`}
                    className="aspect-video w-full rounded-md border border-border object-cover"
                    loading="lazy"
                  />
                  <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
                    Spot {i} · demos {(i - 1) * 10 + 1}–{i * 10}
                  </p>
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              First frame of each batch. Moving the van between batches forces the policy to look for it instead of
              memorizing one reach.
            </figcaption>
          </figure>
        </Article>

        {/* ---------- Update 2 ---------- */}
        <Article
          n={2}
          aside={<FieldNotes update={2} />}
          wide={
            <div className="grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-2">
              <div className="bg-black">
                <LoopVideo
                  src="/media/showtime-sim.mp4"
                  poster="/media/showtime-sim-poster.jpg"
                  label="A simulated yellow SO-101 arm performing a dance routine"
                  className="block aspect-[4/3] h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-accent-ink">{showtime.file}</p>
                <SubHead className="mt-2">{showtime.title}</SubHead>
                <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">{showtime.body}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {showtime.ideas.map((idea) => (
                    <li key={idea} className="flex gap-3">
                      <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-[11px] text-muted-foreground">
                  Clip: the MuJoCo preview. Same timeline runs on the real arm.
                </p>
              </div>
            </div>
          }
        >
          <p className={lede}>
            Before any machine learning, I wanted to understand the arm itself. So I just started messing around with
            it. Every experiment is one Python file talking to the real hardware: read the joints, move them, copy one
            arm with the other, follow my face, record a move and play it back.
          </p>

          <div className="rounded-xl border-2 border-accent p-5 sm:p-6">
            <p className="font-mono text-xs text-accent-ink">{faceTracker.file}</p>
            <SubHead className="mt-2">{faceTracker.title}</SubHead>
            <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{faceTracker.body}</p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.file} className="rounded-xl border border-border p-5">
                <p className="font-mono text-xs text-accent-ink">{p.file}</p>
                <h3 className="mt-2 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ul>
        </Article>

        {/* ---------- Update 1 ---------- */}
        <Article
          n={1}
          aside={
            <>
              <Dateline items={buildLog} />
              <div>
                <h3 className={eyebrow}>Spec sheet</h3>
                <dl className="mt-3 divide-y divide-border border-y border-border">
                  {specs.map((s) => (
                    <div key={s.k} className="py-2.5">
                      <dt className="font-mono text-[11px] text-muted-foreground">{s.k}</dt>
                      <dd className="mt-0.5 text-sm">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <FieldNotes update={1} />
            </>
          }
        >
          <p className={lede}>
            The SO-101 is an open-source robot arm from TheRobotStudio and Hugging Face. I got the kit, 3D-printed the
            parts, and built two of them: a leader arm I move by hand, and a follower arm with motors that copies it
            joint by joint.
          </p>

          <figure>
            <img
              src="/media/kit-pieces.jpg"
              alt="Every part of the SO-ARM101 kit laid out on white: twelve servo boxes, black leader-arm parts, white follower-arm parts, two servo driver boards, power supplies, cables, four C-clamps and screws"
              className="aspect-[3/2] w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
            <figcaption className={caption}>
              Everything in the kit: 12 servos up top, black parts for the leader arm, white parts for the follower,
              plus servo drivers, power, cables and C-clamps.
            </figcaption>
          </figure>

          <p className={para}>
            While the parts printed, I learned MuJoCo with the official SO-101 model: wiggling every joint, moving
            through poses, and running a leader/follower pair in simulation. When the parts were ready, I gave all
            twelve servos their IDs, put both arms together, and calibrated them.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <figure>
              <img
                src="/media/follower-lab.jpg"
                alt="The finished white SO-101 follower arm reaching out over a workbench in a dim lab"
                className="aspect-[3/4] w-full rounded-xl border border-border object-cover"
                loading="lazy"
              />
              <figcaption className={caption}>Nov 18: the follower arm, fully built.</figcaption>
            </figure>
            <figure>
              <div className="overflow-hidden rounded-xl border border-border bg-black">
                <LoopVideo
                  src="/media/teleop.mp4"
                  poster="/media/teleop-poster.jpg"
                  label="Moving the black leader arm by hand while the white follower arm copies it"
                  className="block aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className={caption}>
                Nov 19: first teleop. I move the black leader, the white follower copies it.
              </figcaption>
            </figure>
          </div>

          <div>
            <SubHead>How the two arms talk</SubHead>
            <div className="mt-5 rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1.15fr_auto_1fr] md:gap-2">
                <FlowNode tag="Leader arm" title="I move it by hand" sub="Servos only sense, torque off" />
                <FlowArrow label="6 angles" />
                <FlowNode tag="Laptop · LeRobot" title="Read, copy, record" sub="Plus the iPhone camera" accent />
                <FlowArrow label="6 targets" />
                <FlowNode tag="Follower arm" title="Copies me" sub="Servos on, does the work" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Once a policy is trained, it takes the leader’s place: camera frame and joint angles in, joint targets
                out.
              </p>
            </div>
          </div>
        </Article>
      </main>

      <SiteFooter />
    </div>
  )
}
