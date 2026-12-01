import { BookOpen, CheckSquare, NotebookPen } from 'lucide-react';

export type AppTab = 'plan' | 'log' | 'guide';

interface BottomNavProps {
  activeTab: AppTab;
  noteCount: number;
  onSelectTab: (tab: AppTab) => void;
}

export function BottomNav({ activeTab, noteCount, onSelectTab }: BottomNavProps) {
  const tabs: Array<{
    id: AppTab;
    label: string;
    icon: typeof CheckSquare;
    badge?: number;
  }> = [
    { id: 'plan', label: 'Plan', icon: CheckSquare },
    { id: 'log', label: 'Log', icon: NotebookPen, badge: noteCount > 0 ? noteCount : undefined },
    { id: 'guide', label: 'Guide', icon: BookOpen },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="bottom-nav-safe fixed inset-x-0 bottom-0 z-30 border-t border-border-stone bg-surface/95 backdrop-blur-sm"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-1 px-2 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? 'bg-pine-soft text-pine'
                  : 'text-slate-ink hover:bg-canvas hover:text-ink'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-3 inline-flex min-w-4 items-center justify-center rounded-full bg-pine px-1 text-[10px] font-bold text-white">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
