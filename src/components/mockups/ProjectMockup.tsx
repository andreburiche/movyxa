import type { ProjectMockupVariant } from "@/data/projects";
import { AreaChart, BarChart } from "./charts";

interface ProjectMockupProps {
  variant: ProjectMockupVariant;
  accent: string;
}

function Line({ width, strong = false }: { width: string; strong?: boolean }) {
  return (
    <span
      className={`block h-[0.55em] rounded-full ${strong ? "bg-white/70" : "bg-white/20"}`}
      style={{ width }}
    />
  );
}

function DashboardBody({ accent }: { accent: string }) {
  return (
    <div className="grid h-full grid-cols-[1fr_2fr] gap-[0.8em]">
      <div className="flex flex-col gap-[0.6em] rounded-[0.6em] bg-white/5 p-[0.8em]">
        {["70%", "55%", "80%", "45%"].map((w, i) => (
          <Line key={i} width={w} strong={i === 0} />
        ))}
      </div>
      <div className="flex flex-col gap-[0.6em] rounded-[0.6em] bg-white/5 p-[0.8em]">
        <Line width="40%" strong />
        <AreaChart className="w-full flex-1" color={accent} />
      </div>
    </div>
  );
}

function ServicesBody({ accent }: { accent: string }) {
  return (
    <div className="grid h-full grid-cols-3 gap-[0.7em]">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex flex-col items-center gap-[0.6em] rounded-[0.6em] bg-white/5 p-[0.8em]">
          <span className="size-[2.2em] rounded-full" style={{ background: i === 1 ? accent : `${accent}55` }} />
          <Line width="80%" strong />
          <Line width="60%" />
        </div>
      ))}
    </div>
  );
}

function CasesBody({ accent }: { accent: string }) {
  return (
    <div className="flex h-full flex-col gap-[0.6em]">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex flex-1 items-center gap-[0.8em] rounded-[0.6em] bg-white/5 px-[0.8em]">
          <span className="size-[1.4em] shrink-0 rounded-[0.4em]" style={{ background: `${accent}${i === 0 ? "" : "66"}` }} />
          <div className="flex flex-1 flex-col gap-[0.4em]">
            <Line width="55%" strong />
            <Line width="80%" />
          </div>
        </div>
      ))}
    </div>
  );
}

function TransparencyBody({ accent }: { accent: string }) {
  return (
    <div className="grid h-full grid-cols-[1.4fr_1fr] gap-[0.8em]">
      <div className="flex flex-col gap-[0.6em] rounded-[0.6em] bg-white/5 p-[0.8em]">
        <Line width="50%" strong />
        <BarChart className="w-full flex-1" color={accent} />
      </div>
      <div className="flex flex-col gap-[0.5em] rounded-[0.6em] bg-white/5 p-[0.8em]">
        {["90%", "70%", "85%", "60%", "75%"].map((w, i) => (
          <Line key={i} width={w} strong={i === 0} />
        ))}
      </div>
    </div>
  );
}

const bodies: Record<ProjectMockupVariant, (props: { accent: string }) => React.ReactElement> = {
  dashboard: DashboardBody,
  services: ServicesBody,
  cases: CasesBody,
  transparency: TransparencyBody,
};

export function ProjectMockup({ variant, accent }: ProjectMockupProps) {
  const Body = bodies[variant];

  return (
    <div className="@container" aria-hidden="true">
      <div className="text-[clamp(5px,3.2cqw,10px)]">
        <div className="overflow-hidden rounded-[1em] border border-white/10 bg-[#08200f]">
          <div className="flex items-center gap-[0.4em] border-b border-white/10 px-[1em] py-[0.7em]">
            {["#f87171", "#fbbf24", "#34d399"].map((c) => (
              <span key={c} className="size-[0.6em] rounded-full" style={{ background: c }} />
            ))}
            <span className="ml-[0.6em] h-[0.9em] flex-1 rounded-full bg-white/10" />
          </div>
          <div className="aspect-[16/9] p-[1em]">
            <Body accent={accent} />
          </div>
        </div>
      </div>
    </div>
  );
}
