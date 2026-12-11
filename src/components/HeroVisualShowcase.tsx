import { useRef, useState } from 'react';
import { Box, Code2, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroCodeAnimation } from './HeroCodeAnimation';
import { Hero3DModel, type Hero3DModelHandle } from './Hero3DModel';

type HeroVisualMode = 'code' | '3d';

export function HeroVisualShowcase() {
  const [mode, setMode] = useState<HeroVisualMode>('code');
  const modelRef = useRef<Hero3DModelHandle>(null);

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] zynora-glow-soft transition-colors duration-300 hover:border-[var(--zynora-neon)]">
        {/* Shared Terminal Frame Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--zynora-border-soft)] px-3.5 py-2.5 font-mono text-xs sm:px-4 sm:py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--zynora-neon)]" />
            <span className="truncate text-[11px] text-[var(--zynora-text-secondary)] sm:text-xs">
              {mode === 'code' ? '$ ./zynora --live-exec' : '$ ./zynora_core --render-3d'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {mode === '3d' && (
              <button
                type="button"
                onClick={() => modelRef.current?.resetView()}
                title="Reset 3D orientation"
                className="inline-flex items-center gap-1 rounded border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-2 py-0.5 text-[10px] text-[var(--zynora-text-muted)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>reset</span>
              </button>
            )}

            <div className="flex items-center gap-1 rounded-md border border-[var(--zynora-border)] bg-[var(--zynora-inset)] p-0.5">
              <button
                type="button"
                onClick={() => setMode('code')}
                aria-pressed={mode === 'code'}
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] transition-colors ${
                  mode === 'code'
                    ? 'bg-[var(--zynora-btn-bg)] font-bold text-[var(--zynora-btn-text)]'
                    : 'text-[var(--zynora-text-secondary)] hover:text-[var(--zynora-neon)]'
                }`}
              >
                <Code2 className="h-3 w-3" aria-hidden="true" />
                <span>code</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('3d')}
                aria-pressed={mode === '3d'}
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] transition-colors ${
                  mode === '3d'
                    ? 'bg-[var(--zynora-btn-bg)] font-bold text-[var(--zynora-btn-text)]'
                    : 'text-[var(--zynora-text-secondary)] hover:text-[var(--zynora-neon)]'
                }`}
              >
                <Box className="h-3 w-3" aria-hidden="true" />
                <span>3d</span>
              </button>
            </div>
          </div>
        </div>

        {mode === 'code' ? <HeroCodeAnimation /> : <Hero3DModel ref={modelRef} />}
      </div>

      {/* Status line matching poster bottom metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs">
        <span className="text-[var(--zynora-text-secondary)]">
          status:{' '}
          <span className="font-semibold text-[var(--zynora-neon)]">
            {SITE_CONFIG.statusText}
          </span>
        </span>
        <span className="text-[var(--zynora-text-muted)]">by {SITE_CONFIG.creator}</span>
      </div>
    </div>
  );
}
