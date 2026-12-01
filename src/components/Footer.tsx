import { ArrowLeftRight } from 'lucide-react';

interface FooterProps {
  onOpenBackup: () => void;
}

export function Footer({ onOpenBackup }: FooterProps) {
  return (
    <footer className="mt-8 border-t border-border-stone pt-4 pb-2">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs text-slate-ink">Saved locally on this device</p>
        <button
          type="button"
          onClick={onOpenBackup}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-slate-ink transition hover:bg-pine-soft/50 hover:text-pine active:scale-[0.99]"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Export / Import Progress</span>
        </button>
      </div>
    </footer>
  );
}
