interface HeaderProps {
  overallPercent: number;
}

export function Header({ overallPercent }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border-stone bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pine text-sm font-bold text-white shadow-xs"
            aria-hidden="true"
          >
            ⛳
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold tracking-tight text-ink">
              Fairway Start
            </h1>
            <p className="truncate text-xs text-slate-ink">
              Beginner Golf Curriculum
            </p>
          </div>
        </div>

        <span
          className="inline-flex min-h-9 shrink-0 items-center rounded-full bg-pine-soft px-3 text-xs font-bold text-pine"
          aria-label={`Overall completion ${overallPercent}%`}
        >
          {overallPercent}% done
        </span>
      </div>
    </header>
  );
}
