import { useMemo, useState } from 'react';
import { BackupModal } from './components/BackupModal';
import { BottomNav, type AppTab } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OverallProgressCard } from './components/OverallProgressCard';
import { PracticeLog } from './components/PracticeLog';
import { ReferenceGuide } from './components/ReferenceGuide';
import { SessionDetail } from './components/SessionDetail';
import { StageList } from './components/StageList';
import {
  ALL_SESSIONS,
  ALL_TRACKABLE_ITEM_IDS,
  STAGES,
  getSessionItemIds,
} from './data/curriculum';
import { useGolfProgress } from './hooks/useGolfProgress';
import { computeProgress } from './utils/storage';

export default function App() {
  const {
    state,
    completedSet,
    milestoneSet,
    toggleItem,
    toggleMilestone,
    addNote,
    updateNote,
    deleteNote,
    replaceState,
    resetAll,
  } = useGolfProgress();

  const [activeTab, setActiveTab] = useState<AppTab>('plan');
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [logSessionId, setLogSessionId] = useState<string>('session-1');
  const [backupOpen, setBackupOpen] = useState(false);

  const overall = useMemo(
    () => computeProgress(ALL_TRACKABLE_ITEM_IDS, completedSet),
    [completedSet]
  );

  const completedSessionsCount = useMemo(() => {
    return ALL_SESSIONS.filter((session) => {
      const stats = computeProgress(getSessionItemIds(session), completedSet);
      return stats.total > 0 && stats.completed === stats.total;
    }).length;
  }, [completedSet]);

  const nextSession = useMemo(() => {
    const firstIncomplete = ALL_SESSIONS.find((session) => {
      const stats = computeProgress(getSessionItemIds(session), completedSet);
      return stats.completed < stats.total;
    });
    return firstIncomplete ?? ALL_SESSIONS[0];
  }, [completedSet]);

  const selectedSession = useMemo(
    () => ALL_SESSIONS.find((s) => s.id === selectedSessionId) ?? null,
    [selectedSessionId]
  );

  const activeStageId = useMemo(() => {
    const found = STAGES.find((stage) =>
      stage.sessions.some((session) => session.id === nextSession.id)
    );
    return found?.id ?? STAGES[0].id;
  }, [nextSession.id]);

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    if (tab !== 'plan') {
      setSelectedSessionId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSession = (sessionId: string) => {
    setActiveTab('plan');
    setSelectedSessionId(sessionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogPracticeForSession = (sessionId: string) => {
    setLogSessionId(sessionId);
    setActiveTab('log');
    setSelectedSessionId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <Header overallPercent={overall.percent} />

      <main className="pb-safe-nav mx-auto max-w-lg px-4 pt-4">
        {activeTab === 'plan' && selectedSession && (
          <SessionDetail
            session={selectedSession}
            completedSet={completedSet}
            onToggleItem={toggleItem}
            onBack={() => {
              setSelectedSessionId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onLogPractice={handleLogPracticeForSession}
          />
        )}

        {activeTab === 'plan' && !selectedSession && (
          <div className="space-y-5">
            <OverallProgressCard
              overall={overall}
              completedSessionsCount={completedSessionsCount}
              totalSessionsCount={ALL_SESSIONS.length}
              nextSession={nextSession}
              onOpenSession={handleOpenSession}
            />
            <StageList
              stages={STAGES}
              activeStageId={activeStageId}
              completedSet={completedSet}
              onSelectSession={handleOpenSession}
            />
          </div>
        )}

        {activeTab === 'log' && (
          <PracticeLog
            notes={state.notes}
            preselectedSessionId={logSessionId}
            onAddNote={addNote}
            onUpdateNote={updateNote}
            onDeleteNote={deleteNote}
          />
        )}

        {activeTab === 'guide' && (
          <ReferenceGuide
            milestoneSet={milestoneSet}
            onToggleMilestone={toggleMilestone}
          />
        )}

        <Footer onOpenBackup={() => setBackupOpen(true)} />
      </main>

      <BottomNav
        activeTab={activeTab}
        noteCount={state.notes.length}
        onSelectTab={handleSelectTab}
      />

      <BackupModal
        isOpen={backupOpen}
        state={state}
        onClose={() => setBackupOpen(false)}
        onImportState={replaceState}
        onResetAll={resetAll}
      />
    </div>
  );
}
