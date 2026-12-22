import { component$, type QRL, type Signal, useSignal, $, Slot } from "@builder.io/qwik";
import { PALETTES } from "~/data/resume";

interface Props {
  zoom: Signal<number>;          // 0.4..1.2 — bound to preview transform scale
  isExporting: Signal<boolean>;
  /** True until the resume data arrives — locks export, hides the zoom control. */
  isLoading: boolean;
  onExportPDF$: QRL<() => void>;
  onExportJSON$?: QRL<() => void>;
  onImportJSON$?: QRL<(file: File) => void>;
  onReset$?: QRL<() => void>;
  onPaletteChange$?: QRL<(paletteId: string) => void>;
  paletteId: string;
  /** When false, hides editing actions (used by the read-only home page). */
  showEditingActions?: boolean;
}

/**
 * The sticky top toolbar. Editing actions (reset/import/export-json/palette)
 * are gated behind `showEditingActions`. The zoom control sits on the RIGHT
 * next to its percentage indicator (clearer than buried mid-bar). The default
 * zoom depends on the breakpoint (see ResumeApp).
 */
export const Toolbar = component$<Props>((props) => {
  const fileInputRef = useSignal<HTMLInputElement>();
  const showEditing = props.showEditingActions !== false;
  const accent = (PALETTES.find((p) => p.id === props.paletteId) ?? PALETTES[0]).accent;

  return (
    <header class="no-print sticky top-0 z-30 border-b border-brand-rule bg-white/80 backdrop-blur-md">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 sm:px-5 py-2.5 sm:py-3">
        {/* Brand mark */}
        <div class="flex items-center gap-2.5 mr-1">
          <div
            class="h-8 w-8 rounded-lg flex items-center justify-center font-display font-bold text-white text-sm"
            style={{ background: accent }}
          >
            R
          </div>
          <div>
            <div class="font-display font-semibold text-brand-navy text-[15px] leading-tight">
              Resume Forge
            </div>
            <div class="font-mono text-[10px] text-brand-slate uppercase tracking-wider leading-tight">
              Qwik · Tailwind
            </div>
          </div>
        </div>

        {/* Palette picker (editing only) */}
        {props.onPaletteChange$ && (
          <>
            <div class="h-6 w-px bg-brand-rule" />
            <div class="flex items-center gap-2">
              <span class="font-mono text-[11px] uppercase tracking-wider text-brand-slate">Theme</span>
              {/* Native arrows ignore padding, so draw our own: its right inset
                  matches the text's left padding. */}
              <div class="relative">
                <select
                  class="appearance-none text-sm rounded-md border border-brand-rule bg-white pl-2.5 pr-8 py-1 text-brand-navy outline-none focus:border-brand-orange"
                  value={props.paletteId}
                  onChange$={(_, el) => props.onPaletteChange$!((el as HTMLSelectElement).value)}
                >
                  {PALETTES.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <svg class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-slate" width="10" height="10" viewBox="3 3 18 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4.5 8 12 16 19.5 8"/></svg>
              </div>
              {/* preview swatches */}
              <span class="flex gap-1">
                {(() => {
                  const pal = PALETTES.find((p) => p.id === props.paletteId) ?? PALETTES[0];
                  return [pal.accent, pal.text].map((c) => (
                    <span key={c} class="h-4 w-4 rounded-full border border-black/10" style={{ background: c }} />
                  ));
                })()}
              </span>
            </div>
          </>
        )}

        <div class="flex-1" />

        {/* Action buttons (editing only) */}
        {showEditing && props.onReset$ && (
          <ToolbarButton onClick$={props.onReset$} variant="ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
            Reset
          </ToolbarButton>
        )}

        {showEditing && props.onImportJSON$ && (
          <>
            <ToolbarButton onClick$={$(() => fileInputRef.value?.click())} variant="ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              Import JSON
            </ToolbarButton>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              class="hidden"
              onChange$={(_, el) => {
                const file = (el as HTMLInputElement).files?.[0];
                if (file) props.onImportJSON$!(file);
                (el as HTMLInputElement).value = "";
              }}
            />
          </>
        )}

        {showEditing && props.onExportJSON$ && (
          <ToolbarButton onClick$={props.onExportJSON$} variant="ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export JSON
          </ToolbarButton>
        )}

        <ToolbarButton onClick$={props.onExportPDF$} variant="primary" disabled={props.isLoading || props.isExporting.value}>
          {props.isExporting.value ? (
            <>
              <svg class="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Exporting…
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
              Export PDF
            </>
          )}
        </ToolbarButton>

        {/* Slot for page-specific actions (e.g. Edit / Logout button) */}
        <Slot />

        <div class="h-6 w-px bg-brand-rule" />

        {/* Zoom control — RIGHT side, slider immediately left of the % readout.
            Slider narrows on small screens so it never forces overflow. */}
        <div class={["flex items-center gap-2 text-brand-slate", props.isLoading ? "invisible" : ""]}>
          <span class="font-mono text-[11px] uppercase tracking-wider hidden sm:inline">Zoom</span>
          <input
            type="range"
            min="0.3"
            max="1.2"
            step="0.05"
            value={props.zoom.value}
            onInput$={(_, el) => (props.zoom.value = Number((el as HTMLInputElement).value))}
            class="accent-brand-orange w-20 sm:w-32"
            aria-label="Zoom level"
          />
          <span class="font-mono text-xs w-10 text-right tabular-nums">
            {Math.round(props.zoom.value * 100)}%
          </span>
        </div>
      </div>
    </header>
  );
});

const ToolbarButton = component$<{
  onClick$: QRL<() => void>;
  variant?: "primary" | "ghost";
  disabled?: boolean;
}>((props) => {
  const isPrimary = props.variant === "primary";
  return (
    <button
      type="button"
      disabled={props.disabled}
      onClick$={props.onClick$}
      class={[
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        isPrimary
          ? "bg-brand-orange text-white hover:bg-brand-orange/90 shadow-sm"
          : "text-brand-slate hover:bg-brand-mist hover:text-brand-navy",
      ].join(" ")}
    >
      <Slot />
    </button>
  );
});
