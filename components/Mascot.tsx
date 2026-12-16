/** The Mintaera elephant beside a heading with a speech bubble, as used in the brand decks. */
export type Pose = "headset" | "search" | "sparkle" | "chart" | "happy" | "wink";

export const solutionPose: Record<string, Pose> = {
  "dealflow-360": "headset",
  "revenue-nexus": "search",
  salesforge: "sparkle",
  revpulse: "chart",
};

export function PeekMascot({ pose, bubble, dark = false }: { pose: Pose; bubble?: string; dark?: boolean }) {
  return (
    <div className="hidden shrink-0 items-start gap-3 sm:flex" aria-hidden>
      {bubble && (
        <div
          className={`relative mt-2 max-w-[220px] rounded-2xl px-4 py-3 text-[13px] leading-snug shadow-[0_14px_30px_-18px_rgba(11,36,32,.45)] ${
            dark ? "border border-white/10 bg-white/[0.07] text-white/85" : "border border-line bg-white text-ink/75"
          }`}
        >
          {bubble}
          <span
            className={`absolute -right-[7px] top-5 h-3 w-3 rotate-45 border-r border-t ${dark ? "border-white/10 bg-[#13302b]" : "border-line bg-white"}`}
          />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/mascot-${pose}.webp`} alt="" width={400} height={364} className="h-auto w-28 drop-shadow-[0_12px_18px_rgba(11,36,32,.22)] md:w-36" />
    </div>
  );
}
