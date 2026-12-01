import { AlertTriangle, Check, Copy, Download, RotateCcw, Upload, X } from 'lucide-react';
import { useMemo, useState, type ChangeEvent } from 'react';
import { ALL_MILESTONE_IDS, ALL_TRACKABLE_ITEM_IDS } from '../data/curriculum';
import type { PersistedState } from '../types/curriculum';
import {
  buildCompactSnippet,
  buildExportJson,
  parseImportJson,
  type ImportParseResult,
} from '../utils/storage';

interface BackupModalProps {
  isOpen: boolean;
  state: PersistedState;
  onClose: () => void;
  onImportState: (next: PersistedState) => void;
  onResetAll: () => void;
}

const VALID_ITEM_SET = new Set(ALL_TRACKABLE_ITEM_IDS);
const VALID_MILESTONE_SET = new Set(ALL_MILESTONE_IDS);

export function BackupModal({
  isOpen,
  state,
  onClose,
  onImportState,
  onResetAll,
}: BackupModalProps) {
  const [copied, setCopied] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [preview, setPreview] = useState<ImportParseResult | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const compactSnippet = useMemo(() => buildCompactSnippet(state), [state]);

  if (!isOpen) return null;

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(compactSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setImportError(
        'Clipboard copy was blocked. Tap the text box above to select and copy it manually.'
      );
    }
  };

  const handleDownloadJson = () => {
    const json = buildExportJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `beginner-golf-progress-${dateStamp}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleParseText = (raw: string) => {
    if (!raw.trim()) {
      setPreview(null);
      setImportError('Paste a saved JSON snippet first.');
      return;
    }
    const result = parseImportJson(raw, VALID_ITEM_SET, VALID_MILESTONE_SET);
    if (result.ok) {
      setPreview(result);
      setImportError(null);
    } else {
      setPreview(null);
      setImportError(result.error);
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setPasteText(text);
      handleParseText(text);
    } catch {
      setPreview(null);
      setImportError('Could not read the selected file.');
    }
  };

  const handleConfirmImport = () => {
    if (!preview) return;
    onImportState(preview.state);
    setPreview(null);
    setPasteText('');
    setImportError(null);
    onClose();
  };

  const handleConfirmReset = () => {
    onResetAll();
    setConfirmReset(false);
    setPreview(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
    >
      <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-border-stone bg-surface p-5 shadow-xl sm:rounded-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="backup-modal-title" className="text-lg font-extrabold text-ink">
              Export / Import Progress
            </h2>
            <p className="mt-0.5 text-sm text-slate-ink">
              Copy this tiny snippet to Notes or text yourself before clearing browser data or switching phones.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-stone text-slate-ink hover:bg-canvas hover:text-ink"
            aria-label="Close export and import modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Copy tiny JSON snippet */}
          <div className="rounded-xl border border-border-stone bg-canvas/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-ink">Export Snippet</h3>
              <span className="text-xs font-semibold text-slate-ink">
                {state.completedIds.length} drills · {state.unlockedMilestoneIds.length} bag ·{' '}
                {state.notes.length} notes
              </span>
            </div>

            <textarea
              readOnly
              rows={2}
              value={compactSnippet}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Exported progress JSON snippet"
              className="mt-2.5 w-full rounded-xl border border-border-stone bg-surface p-2.5 font-mono text-xs text-ink"
            />

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-pine px-4 text-sm font-bold text-white transition hover:bg-pine-hover"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied Snippet!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy JSON Snippet
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-border-stone bg-surface px-3.5 text-xs font-semibold text-ink transition hover:bg-canvas"
              >
                <Download className="h-4 w-4 text-pine" aria-hidden="true" />
                <span>Download .json</span>
              </button>
            </div>
          </div>

          {/* Paste snippet or upload file */}
          <div className="rounded-xl border border-border-stone bg-canvas/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-ink">Import / Restore</h3>
              <label className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-pine underline underline-offset-2">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Or upload .json file</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <textarea
              value={pasteText}
              onChange={(e) => {
                setPasteText(e.target.value);
                if (preview) setPreview(null);
                if (importError) setImportError(null);
              }}
              rows={3}
              placeholder='Paste your saved JSON snippet here (e.g. {"v":1,...})'
              aria-label="Paste saved JSON snippet to restore"
              className="mt-2.5 w-full rounded-xl border border-border-stone bg-surface p-2.5 font-mono text-xs text-ink"
            />

            <button
              type="button"
              onClick={() => handleParseText(pasteText)}
              className="mt-2.5 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-pine bg-surface px-4 text-sm font-bold text-pine transition hover:bg-pine-soft"
            >
              Validate Snippet
            </button>

            {importError && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
                {importError}
              </p>
            )}

            {preview && (
              <div className="mt-3 rounded-xl border border-pine/30 bg-pine-soft p-3">
                <p className="text-xs font-bold text-pine">
                  Backup ready to restore:
                </p>
                <p className="mt-1 text-xs text-ink">
                  {preview.summary.completedCount} completed items ·{' '}
                  {preview.summary.milestoneCount} bag unlocks ·{' '}
                  {preview.summary.noteCount} practice notes
                </p>
                <button
                  type="button"
                  onClick={handleConfirmImport}
                  className="mt-2.5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-pine px-4 text-sm font-bold text-white hover:bg-pine-hover"
                >
                  Restore Progress
                </button>
              </div>
            )}
          </div>

          {/* Reset */}
          <div className="rounded-xl border border-red-200 bg-red-50/50 p-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-800"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset All Progress &amp; Notes
              </button>
            ) : (
              <div className="space-y-2.5">
                <p className="flex items-start gap-2 text-xs font-semibold text-red-800">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  This will permanently clear all checked goals, bag unlocks, and practice
                  notes in this browser.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-red-700 px-3 text-sm font-semibold text-white hover:bg-red-800"
                  >
                    Yes, Clear Everything
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border-stone bg-surface px-4 text-sm font-semibold text-ink"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
