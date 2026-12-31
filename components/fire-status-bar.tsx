import { FIRE_MAP_URL, type FireStatus } from "@/lib/fire-shared";
import { ArrowUpRight, Flame } from "./icons";

export function FireStatusBar({ fire }: { fire: FireStatus }) {
  const { isUrgent, status, jurisdiction } = fire;

  return (
    <div
      className={`border-b text-white transition-colors duration-500 ${
        isUrgent
          ? "border-[#3d5a3e] bg-[#3d5a3e]"
          : "border-[#3d5a3e] bg-[#3d5a3e]"
      }`}
      role="status"
      aria-live="polite"
    >
      <a
        href={FIRE_MAP_URL}
        target="_blank"
        rel="noreferrer"
        className="group mx-auto flex max-w-[90rem] items-center justify-center gap-2 px-2 py-2 sm:gap-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold tracking-wide md:gap-4 md:py-3.5"
      >
        <Flame className={`h-5 w-5 shrink-0 ${isUrgent ? 'animate-pulse text-[#e0c46d]' : 'text-[#f5d57b]'}`} />
        <span className="max-w-28 text-center text-[10px] leading-tight font-semibold uppercase text-white sm:max-w-none sm:text-sm sm:tracking-widest sm:text-white/80">{jurisdiction} fire status</span>
        <span aria-hidden="true" className="hidden h-1.5 w-1.5 rounded-full bg-[#f5d57b] sm:block" />
        <span className={`text-center font-bold text-[11px] leading-tight sm:text-[15px] drop-shadow-sm uppercase tracking-wide ${isUrgent ? 'text-[#ffcf40]' : 'text-white'}`}>{status}</span>
        <span className="hidden text-white/70 lg:inline">Check the morning you travel</span>
        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-white/70" />
      </a>
    </div>
  );
}
