import { Briefcase, Check, Compass, Info, MapPin, Ruler } from 'lucide-react';
import { useState } from 'react';
import {
  BAG_UNLOCK_MILESTONES,
  CARRY_BENCHMARKS,
  HALF_SET_BLUEPRINT,
  LONDON_VENUES,
  SHAFT_AND_FIT_NOTES,
  SUNDAY_BAGS_UNDER_100,
} from '../data/curriculum';

type GuideSubTab = 'distances' | 'gear' | 'venues';

interface ReferenceGuideProps {
  milestoneSet: ReadonlySet<string>;
  onToggleMilestone: (id: string) => void;
}

export function ReferenceGuide({
  milestoneSet,
  onToggleMilestone,
}: ReferenceGuideProps) {
  const [subTab, setSubTab] = useState<GuideSubTab>('distances');

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Reference sections"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-border-stone bg-surface p-1.5 shadow-xs"
      >
        {[
          { id: 'distances' as const, label: 'Distances & Bag', icon: Ruler },
          { id: 'gear' as const, label: 'Gear', icon: Briefcase },
          { id: 'venues' as const, label: 'Venues', icon: MapPin },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(item.id)}
              className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold transition ${
                active
                  ? 'bg-pine text-white shadow-xs'
                  : 'text-slate-ink hover:bg-canvas hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {subTab === 'distances' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
            <h2 className="text-base font-extrabold text-ink">
              Carry Distance Benchmarks (Air Carry)
            </h2>
            <p className="mt-1 text-xs text-slate-ink">
              Judge shots strictly by air carry, not total roll. Built around standard-length A-flex (5&apos;7&quot;) shafts.
            </p>

            <div className="mt-3 space-y-2.5">
              {CARRY_BENCHMARKS.map((row) => (
                <div
                  key={row.club}
                  className="rounded-xl border border-border-stone bg-canvas/65 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-ink">{row.club}</span>
                    <span className="rounded-md bg-surface px-2 py-0.5 text-xs font-semibold text-slate-ink ring-1 ring-border-stone">
                      {row.loft}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-surface p-2.5 ring-1 ring-border-stone">
                      <p className="text-[11px] font-bold text-slate-ink uppercase">
                        Beginner
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-pine">
                        {row.beginnerCarry}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-ink">
                        {row.beginnerNote}
                      </p>
                    </div>
                    <div className="rounded-lg bg-pine-soft/50 p-2.5 ring-1 ring-pine/20">
                      <p className="text-[11px] font-bold text-pine uppercase">
                        12–18 Mos
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-pine">
                        {row.intermediateCarry}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-ink">
                        {row.intermediateNote}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
            <h2 className="text-base font-extrabold text-ink">
              Club Unpacking Milestones
            </h2>
            <p className="mt-1 text-xs text-slate-ink">
              Keep extra irons in the closet until air-carry triggers create a real 10-yard gap.
            </p>

            <div className="mt-3 space-y-2.5">
              {BAG_UNLOCK_MILESTONES.map((milestone) => {
                const checked = milestoneSet.has(milestone.id);
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleMilestone(milestone.id)}
                    className={`flex min-h-14 w-full items-start gap-3.5 rounded-xl border p-4 text-left transition ${
                      checked
                        ? 'border-pine/40 bg-pine-soft/50'
                        : 'border-border-stone bg-canvas/60 hover:border-pine/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 ${
                        checked
                          ? 'border-pine bg-pine text-white'
                          : 'border-ink/50 bg-surface text-transparent'
                      }`}
                    >
                      <Check className="h-4.5 w-4.5 stroke-[3]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-sm font-extrabold text-ink">
                          {milestone.club}
                        </span>
                        <span className="text-xs font-semibold text-slate-ink">
                          {milestone.loft}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-pine">
                        Trigger: {milestone.trigger}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-ink">
                        {milestone.details}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border-l-4 border-cue-border bg-cue-bg p-3">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-cue-ink uppercase">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                The 5-Iron (23°) Rule
              </p>
              <p className="mt-1 text-xs text-cue-ink">
                Never unpack it. The 23° 5-Hybrid natively replaces this iron, launching higher and landing softer from the turf than a 5-iron ever will at amateur swing speeds.
              </p>
            </div>
          </section>
        </div>
      )}

      {subTab === 'gear' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
            <h2 className="text-base font-extrabold text-ink">
              The Ideal 5-Club Half-Set Blueprint
            </h2>
            <p className="mt-1 text-xs text-slate-ink">
              Skip cheap box sets; piece together forgiving Super-Game-Improvement clubs (~£200–£300 second-hand).
            </p>
            <div className="mt-3 space-y-2.5">
              {HALF_SET_BLUEPRINT.map((club) => (
                <div
                  key={club.slot}
                  className="rounded-xl border border-border-stone bg-canvas/65 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-pine uppercase">
                      {club.slot}
                    </span>
                    <span className="rounded-md bg-surface px-2 py-0.5 text-xs font-semibold text-slate-ink ring-1 ring-border-stone">
                      {club.loft}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-extrabold text-ink">{club.club}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-ink">{club.why}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {club.models.map((model) => (
                      <span
                        key={model}
                        className="rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-ink ring-1 ring-border-stone"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
            <h2 className="text-base font-extrabold text-ink">
              5&apos;7&quot; Shaft, Fit &amp; Club Notes
            </h2>
            <div className="mt-3 space-y-2.5">
              {SHAFT_AND_FIT_NOTES.map((note) => (
                <div
                  key={note.title}
                  className="rounded-xl border border-border-stone bg-canvas/65 p-3.5"
                >
                  <h3 className="text-sm font-bold text-ink">{note.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-ink">{note.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs">
            <h2 className="text-base font-extrabold text-ink">
              Lightweight Sunday Stand Bags (Under £100)
            </h2>
            <p className="mt-1 text-xs text-slate-ink">
              Look for a 6–6.5&quot; top with pop-out legs for 6–8 clubs so grips stay dry and untangled.
            </p>
            <div className="mt-3 space-y-2.5">
              {SUNDAY_BAGS_UNDER_100.map((bag) => (
                <div
                  key={bag.name}
                  className="rounded-xl border border-border-stone bg-canvas/65 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">{bag.name}</h3>
                    <span className="shrink-0 rounded-md bg-pine-soft px-2 py-0.5 text-xs font-bold text-pine">
                      {bag.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-ink">{bag.details}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {subTab === 'venues' && (
        <div className="space-y-4">
          {[
            {
              category: 'par3' as const,
              title: 'Par-3 & Short Courses (Best for Session 6)',
            },
            {
              category: 'range' as const,
              title: 'Beginner-Friendly Driving Ranges (Sessions 1–5)',
            },
            {
              category: 'zero-anxiety' as const,
              title: 'Indoor Simulator & Park Options (Zero-Anxiety)',
            },
          ].map((group) => (
            <section
              key={group.category}
              className="rounded-2xl border border-border-stone bg-surface p-4 shadow-xs"
            >
              <h2 className="flex items-center gap-2 text-base font-extrabold text-ink">
                <Compass className="h-4 w-4 text-pine" aria-hidden="true" />
                {group.title}
              </h2>
              <div className="mt-3 space-y-2.5">
                {LONDON_VENUES.filter((v) => v.category === group.category).map((venue) => (
                  <article
                    key={venue.name}
                    className="rounded-xl border border-border-stone bg-canvas/65 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-ink">{venue.name}</h3>
                      <span className="rounded-md bg-surface px-2 py-0.5 text-[11px] font-semibold text-slate-ink ring-1 ring-border-stone">
                        {venue.area}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-ink">
                      {venue.summary}
                    </p>
                    <ul className="mt-2 space-y-1 border-l-2 border-pine/30 pl-3 text-xs text-ink/90">
                      {venue.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
