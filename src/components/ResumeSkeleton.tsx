import { component$ } from "@builder.io/qwik";

// Tones derive from the theme variables so the skeleton follows the palette.
const TONES = {
  strong: "rgba(var(--text-rgb), 0.2)",
  soft: "rgba(var(--text-rgb), 0.09)",
  accent: "rgba(var(--accent-rgb), 0.28)",
} as const;

const CONTACT_WIDTHS = [84, 62, 62, 52, 66];
const SUMMARY_WIDTHS = ["96%", "91%", "98%", "94%", "24%"];
const LANGUAGE_WIDTHS = [74, 66, 58];
const SKILL_GROUPS = [
  { label: 116, chips: [62, 74, 48, 54, 36, 32] },
  { label: 82, chips: [58, 48, 42, 84, 38, 52, 64, 60, 44, 72, 56, 50] },
  { label: 74, chips: [50, 82, 76, 68, 86, 40] },
];
const EXPERIENCE_LINES = [
  ["95%", "88%", "92%", "56%"],
  ["90%", "96%", "42%"],
];

interface BarProps {
  w: number | string;
  h: number;
  tone?: keyof typeof TONES;
}

/** One placeholder line. */
const Bar = ({ w, h, tone = "soft" }: BarProps) => (
  <div
    class="rounded"
    style={{
      width: typeof w === "number" ? `${w}px` : w,
      height: `${h}px`,
      background: TONES[tone],
    }}
  />
);

/**
 * Placeholder page shown until the resume data arrives. Shares the paper
 * classes and rough layout of ResumePreview so the swap doesn't jump.
 */
export const ResumeSkeleton = component$(() => (
  <div
    role="status"
    aria-label="Loading resume"
    class="resume-page paper-decorations shadow-paper bg-white"
  >
    <div aria-hidden="true" class="animate-pulse motion-reduce:animate-none">
      {/* Name, title, contacts */}
      <Bar w={300} h={30} tone="strong" />
      <div class="mt-3 space-y-2">
        <Bar w="94%" h={14} tone="accent" />
        <Bar w="46%" h={14} tone="accent" />
      </div>
      <div class="mt-4 flex gap-[18px]">
        {CONTACT_WIDTHS.map((w, i) => (
          <Bar key={i} w={w} h={11} />
        ))}
      </div>

      <div class="mt-10 space-y-9">
        {/* Summary */}
        <section>
          <Bar w={98} h={16} tone="strong" />
          <div class="mt-4 space-y-2.5">
            {SUMMARY_WIDTHS.map((w, i) => (
              <Bar key={i} w={w} h={11} />
            ))}
          </div>
        </section>

        {/* Languages */}
        <section>
          <Bar w={118} h={16} tone="strong" />
          <div class="mt-4 grid grid-cols-3 gap-x-6">
            {LANGUAGE_WIDTHS.map((w, i) => (
              <div key={i} class="flex items-center justify-between">
                <div class="space-y-1.5">
                  <Bar w={w} h={12} />
                  <Bar w={44} h={9} />
                </div>
                <div class="flex">
                  {[0, 1, 2, 3, 4].map((dot) => (
                    <span key={dot} class="prof-dot" style={{ background: TONES.accent }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <Bar w={190} h={16} tone="strong" />
          <div class="mt-4 space-y-5">
            {SKILL_GROUPS.map((group, i) => (
              <div key={i}>
                <Bar w={group.label} h={11} tone="accent" />
                <div class="mt-3 flex flex-wrap gap-x-[18px] gap-y-3">
                  {group.chips.map((w, j) => (
                    <Bar key={j} w={w} h={12} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <Bar w={132} h={16} tone="strong" />
          <div class="mt-4 space-y-6">
            {EXPERIENCE_LINES.map((lines, i) => (
              <div key={i} class="flex">
                <div class="w-[104px] flex-shrink-0 space-y-2">
                  <Bar w={84} h={10} tone="strong" />
                  <Bar w={56} h={9} />
                </div>
                <span
                  class="mt-0.5 h-[9px] w-[9px] flex-shrink-0 rounded-full"
                  style={{ background: TONES.strong }}
                />
                <div class="flex-1 space-y-2.5 pl-4">
                  <Bar w="44%" h={13} />
                  <Bar w="30%" h={12} tone="accent" />
                  {lines.map((w, j) => (
                    <Bar key={j} w={w} h={10} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </div>
));
