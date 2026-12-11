import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, SkipForward } from 'lucide-react';

interface CodeLine {
  tokens: { text: string; tone: 'keyword' | 'fn' | 'string' | 'ident' | 'comment' | 'muted' }[];
}

interface CodeScene {
  filename: string;
  lines: CodeLine[];
  logs: string[];
}

const CODE_SCENES: CodeScene[] = [
  {
    filename: 'zynora.studio.ts',
    lines: [
      {
        tokens: [
          { text: '// ZYNORA: ideas in, code out.', tone: 'comment' },
        ],
      },
      {
        tokens: [
          { text: 'import ', tone: 'keyword' },
          { text: '{ ', tone: 'muted' },
          { text: 'buildWeb', tone: 'fn' },
          { text: ', ', tone: 'muted' },
          { text: 'automate', tone: 'fn' },
          { text: ' } ', tone: 'muted' },
          { text: 'from ', tone: 'keyword' },
          { text: "'@zynora/core'", tone: 'string' },
          { text: ';', tone: 'muted' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: 'const ', tone: 'keyword' },
          { text: 'project ', tone: 'ident' },
          { text: '= ', tone: 'muted' },
          { text: 'await ', tone: 'keyword' },
          { text: 'buildWeb', tone: 'fn' },
          { text: '({', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: '  client', tone: 'ident' },
          { text: ': ', tone: 'muted' },
          { text: "'Business & Startup'", tone: 'string' },
          { text: ',', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: '  stack', tone: 'ident' },
          { text: ': [', tone: 'muted' },
          { text: "'React'", tone: 'string' },
          { text: ', ', tone: 'muted' },
          { text: "'TypeScript'", tone: 'string' },
          { text: ', ', tone: 'muted' },
          { text: "'API'", tone: 'string' },
          { text: '],', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: '  responsive', tone: 'ident' },
          { text: ': ', tone: 'muted' },
          { text: 'true', tone: 'keyword' },
          { text: ',', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: '});', tone: 'muted' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: 'await ', tone: 'keyword' },
          { text: 'automate', tone: 'fn' },
          { text: '.deploy(project);', tone: 'ident' },
        ],
      },
    ],
    logs: [
      '> compiling modules [react, ts, tailwind]...',
      '> optimizing responsive layout & assets...',
      '✓ BUILD COMPLETE — status: live & ready',
    ],
  },
  {
    filename: 'automation_engine.py',
    lines: [
      {
        tokens: [
          { text: '# Intelligent workflow & data automation', tone: 'comment' },
        ],
      },
      {
        tokens: [
          { text: 'from ', tone: 'keyword' },
          { text: 'zynora.pipeline ', tone: 'ident' },
          { text: 'import ', tone: 'keyword' },
          { text: 'WorkflowEngine', tone: 'fn' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: 'engine ', tone: 'ident' },
          { text: '= ', tone: 'muted' },
          { text: 'WorkflowEngine', tone: 'fn' },
          { text: '(mode=', tone: 'muted' },
          { text: '"production"', tone: 'string' },
          { text: ')', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: 'engine.connect(', tone: 'ident' },
          { text: '["forms", "webhooks", "reports"]', tone: 'string' },
          { text: ')', tone: 'muted' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: 'for ', tone: 'keyword' },
          { text: 'task ', tone: 'ident' },
          { text: 'in ', tone: 'keyword' },
          { text: 'engine.stream():', tone: 'fn' },
        ],
      },
      {
        tokens: [
          { text: '    engine.process_and_sync(task)', tone: 'ident' },
        ],
      },
      {
        tokens: [
          { text: '    print(', tone: 'fn' },
          { text: 'f"✓ synced: {task.id}"', tone: 'string' },
          { text: ')', tone: 'muted' },
        ],
      },
    ],
    logs: [
      '> connecting triggers [webhooks, csv, api]...',
      '> executing automated data pipeline...',
      '✓ SYNCED — 0 manual steps required',
    ],
  },
  {
    filename: 'academic_capstone.py',
    lines: [
      {
        tokens: [
          { text: '# UG / PG Guided Academic Project Build', tone: 'comment' },
        ],
      },
      {
        tokens: [
          { text: 'from ', tone: 'keyword' },
          { text: 'zynora.academic ', tone: 'ident' },
          { text: 'import ', tone: 'keyword' },
          { text: 'ProjectMentor', tone: 'fn' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: 'tracks ', tone: 'ident' },
          { text: '= [', tone: 'muted' },
          { text: '"AI/ML"', tone: 'string' },
          { text: ', ', tone: 'muted' },
          { text: '"Vision"', tone: 'string' },
          { text: ', ', tone: 'muted' },
          { text: '"Web"', tone: 'string' },
          { text: ', ', tone: 'muted' },
          { text: '"App"', tone: 'string' },
          { text: ']', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: 'kit ', tone: 'ident' },
          { text: '= ', tone: 'muted' },
          { text: 'ProjectMentor', tone: 'fn' },
          { text: '.prepare(', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: '    codebase=', tone: 'ident' },
          { text: '"clean & documented"', tone: 'string' },
          { text: ',', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: '    deliverables=', tone: 'ident' },
          { text: '["PPT", "Report", "Viva"]', tone: 'string' },
          { text: ',', tone: 'muted' },
        ],
      },
      {
        tokens: [
          { text: ')', tone: 'muted' },
        ],
      },
    ],
    logs: [
      '> verifying model & frontend integration...',
      '> packaging report, Canva PPT & viva guide...',
      '✓ READY — ready for final demonstration',
    ],
  },
];

const TONE_CLASS: Record<CodeLine['tokens'][number]['tone'], string> = {
  keyword: 'text-[var(--zynora-neon)] font-semibold',
  fn: 'text-[var(--zynora-green)] font-medium',
  string: 'text-[var(--zynora-text-secondary)]',
  ident: 'text-[var(--zynora-text)]',
  comment: 'text-[var(--zynora-text-muted)] italic',
  muted: 'text-[var(--zynora-text-muted)]',
};

function getTotalChars(scene: CodeScene): number {
  return scene.lines.reduce(
    (sum, line) => sum + line.tokens.reduce((s, t) => s + t.text.length, 0) + 1,
    0,
  );
}

export function HeroCodeAnimation() {
  const prefersReducedMotion = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const scene = CODE_SCENES[sceneIdx];
  const totalChars = getTotalChars(scene);

  const [typedChars, setTypedChars] = useState(prefersReducedMotion ? totalChars : 0);
  const [visibleLogs, setVisibleLogs] = useState(prefersReducedMotion ? scene.logs.length : 0);

  // Reset progress when switching scenes
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedChars(getTotalChars(CODE_SCENES[sceneIdx]));
      setVisibleLogs(CODE_SCENES[sceneIdx].logs.length);
      return;
    }
    setTypedChars(0);
    setVisibleLogs(0);
  }, [sceneIdx, prefersReducedMotion]);

  // Live typing + terminal execution stream loop
  useEffect(() => {
    if (prefersReducedMotion || paused) return;

    if (typedChars < totalChars) {
      const timer = window.setTimeout(() => {
        setTypedChars((c) => Math.min(totalChars, c + 2));
      }, 24);
      return () => window.clearTimeout(timer);
    }

    if (visibleLogs < scene.logs.length) {
      const logTimer = window.setTimeout(() => {
        setVisibleLogs((l) => l + 1);
      }, 380);
      return () => window.clearTimeout(logTimer);
    }

    const nextSceneTimer = window.setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % CODE_SCENES.length);
    }, 2400);

    return () => window.clearTimeout(nextSceneTimer);
  }, [paused, prefersReducedMotion, scene.logs.length, totalChars, typedChars, visibleLogs]);

  // Render typed slice per line cleanly
  let remaining = typedChars;
  const progressPct = Math.min(100, Math.round((typedChars / Math.max(1, totalChars)) * 100));

  return (
    <div className="flex min-h-[340px] flex-col justify-between bg-[var(--zynora-inset)] p-3.5 font-mono text-xs sm:h-[380px] sm:p-5">
      {/* Top File & Controls Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--zynora-border-soft)] pb-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
          {CODE_SCENES.map((s, idx) => (
            <button
              key={s.filename}
              type="button"
              onClick={() => setSceneIdx(idx)}
              className={`shrink-0 rounded px-2 py-1 text-[10.5px] transition-colors sm:text-[11px] ${
                idx === sceneIdx
                  ? 'border border-[var(--zynora-neon)] bg-[var(--zynora-surface-elevated)] font-semibold text-[var(--zynora-neon)]'
                  : 'text-[var(--zynora-text-muted)] hover:text-[var(--zynora-text)]'
              }`}
            >
              {s.filename}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 pl-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume code animation' : 'Pause code animation'}
            className="rounded border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-1 text-[var(--zynora-text-secondary)] hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={() => setSceneIdx((prev) => (prev + 1) % CODE_SCENES.length)}
            aria-label="Next code snippet"
            className="rounded border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-1 text-[var(--zynora-text-secondary)] hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
          >
            <SkipForward className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Live Typed Code Body */}
      <div className="my-3 flex-1 overflow-x-auto leading-5 sm:leading-6">
        {scene.lines.map((line, lineIdx) => {
          const lineLen = line.tokens.reduce((s, t) => s + t.text.length, 0);
          const showCursorHere = remaining >= 0 && remaining <= lineLen;

          if (remaining <= 0 && lineIdx > 0 && typedChars < totalChars) {
            return null;
          }

          let lineBudget = Math.max(0, remaining);
          remaining -= lineLen + 1;

          return (
            <div key={lineIdx} className="flex items-start">
              <span className="mr-2.5 w-4 shrink-0 select-none text-right text-[10px] text-[var(--zynora-text-muted)] opacity-60 sm:mr-3 sm:w-5 sm:text-[11px]">
                {String(lineIdx + 1).padStart(2, '0')}
              </span>
              <pre className="whitespace-pre font-mono text-[10.5px] sm:text-xs">
                {line.tokens.map((tok, tokIdx) => {
                  if (lineBudget <= 0) return null;
                  const slice = tok.text.slice(0, lineBudget);
                  lineBudget -= slice.length;
                  return (
                    <span key={tokIdx} className={TONE_CLASS[tok.tone]}>
                      {slice}
                    </span>
                  );
                })}
                {showCursorHere && typedChars < totalChars && (
                  <span
                    aria-hidden="true"
                    className="terminal-cursor ml-0.5 inline-block h-3.5 w-1.5 bg-[var(--zynora-neon)] align-middle"
                  />
                )}
              </pre>
            </div>
          );
        })}
      </div>

      {/* Live Execution Output Console */}
      <div className="rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-3">
        <div className="mb-2 flex items-center justify-between text-[10px] text-[var(--zynora-text-muted)]">
          <span>$ run --watch {scene.filename}</span>
          <span className="font-semibold text-[var(--zynora-neon)]">{progressPct}%</span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--zynora-inset)]">
          <div
            className="h-full bg-[var(--zynora-neon)] transition-all duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-2.5 min-h-[3.25rem] space-y-0.5 text-[11px]">
          {visibleLogs === 0 ? (
            <p className="text-[var(--zynora-text-muted)]">
              &gt; writing source buffer...
              <span className="terminal-cursor ml-1 inline-block h-3 w-1.5 bg-[var(--zynora-neon)] align-middle" />
            </p>
          ) : (
            scene.logs.slice(0, visibleLogs).map((log, i) => {
              const isFinal = i === scene.logs.length - 1;
              return (
                <p
                  key={log}
                  className={
                    isFinal
                      ? 'font-semibold text-[var(--zynora-neon)]'
                      : 'text-[var(--zynora-text-secondary)]'
                  }
                >
                  {log}
                </p>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
