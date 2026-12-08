import Link from "next/link";
import { ArrowRight } from "./icons";
import type { RoadReport } from "@/lib/content/types";
import { WeatherCard } from "./weather-card";

/** Built by lib/content (toRoadReport), which applies the stale-report safeguard. */
export type HeroRoadReport = RoadReport;

const statusColor: Record<NonNullable<HeroRoadReport["tone"]>, string> = {
  open: "bg-[#d3b350]",
  caution: "bg-[#e0a24a]",
  closed: "bg-[#d9555f]",
};

const unavailableReport: HeroRoadReport = {
  status: "Confirm access before leaving",
  note: "Check official BLM visitor information before traveling",
  updatedLabel: "Road report unavailable",
  href: "https://www.blm.gov/visit/garnet-ghost-town",
  tone: "caution",
};

export function HeroConditions({ roadReport, layout = "original" }: { roadReport?: HeroRoadReport; layout?: "original" | "strip" }) {
  const report = roadReport ?? unavailableReport;
  const tone = report.tone ?? "caution";

  return (
    <aside
      aria-label="Current weather and road access"
      className={layout === "strip" ? "grid w-full grid-cols-[.88fr_1.12fr] items-center text-[#f8f6f1] md:grid-cols-[1fr_1.4fr] md:gap-10" : "grid w-full grid-cols-[.88fr_1.12fr] border-t border-white/20 pt-4 text-[#f8f6f1] lg:block lg:min-w-0 lg:border-t-0 lg:pt-0"}
    >
      <div className={layout === "strip" ? "pr-4" : "pr-4 lg:pr-0"}>
        <WeatherCard compact />
      </div>

      <Link
        href={report.href}
        className={layout === "strip" ? "group border-l border-white/18 pl-4 md:pl-10" : "group border-l border-white/18 pl-4 lg:mt-4 lg:block lg:border-t lg:border-l-0 lg:pt-4 lg:pl-0"}
      >
        <span className="flex items-center justify-between gap-3">
          <span className="label-type flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.17em] text-white/72 uppercase">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${statusColor[tone]}`}
            />
            Road access
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-white/68 transition-transform group-hover:translate-x-1" />
        </span>
        <strong className="mt-1.5 block text-sm leading-5 font-semibold text-white/90">
          {report.status}
        </strong>
        <span className="mt-1 hidden text-xs leading-5 text-white/74 sm:block">
          {report.note}
        </span>
        <span
          data-road-updated
          className="mt-1 block text-[0.65rem] font-semibold tracking-[0.08em] text-white/68 uppercase"
        >
          {report.updatedLabel}
        </span>
      </Link>
    </aside>
  );
}
