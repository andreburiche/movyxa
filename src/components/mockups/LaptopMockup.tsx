import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/cn";
import { AreaChart, BarChart, DonutChart } from "./charts";

const SIDEBAR_ITEMS = ["Visão geral", "Projetos", "Processos", "Relatórios", "Integrações"];

const KPIS = [
  { label: "Solicitações", value: "1.284", trend: "+12%" },
  { label: "Concluídas", value: "96%", trend: "+4%" },
  { label: "Tempo médio", value: "2,4h", trend: "-18%" },
];

const ROWS = [
  { name: "Integração ERP", status: "Ativo", color: "#10b981" },
  { name: "Portal público", status: "Publicado", color: "#0b5d2c" },
  { name: "Automação RH", status: "Em teste", color: "#f59e0b" },
];

function DashboardScreen() {
  return (
    <div className="flex aspect-[16/10] w-full overflow-hidden bg-[#f2f7f0] text-[#0b1a12]">
      <aside className="flex w-[20%] flex-col gap-[0.6em] bg-[#0b1a12] p-[1em] text-white">
        <div className="mb-[0.8em] flex items-center gap-[0.4em]">
          <LogoMark className="h-[1.4em] w-auto" />
          <span className="font-display text-[0.95em] font-bold tracking-wider">MOVYXA</span>
        </div>
        {SIDEBAR_ITEMS.map((item, index) => (
          <span
            key={item}
            className={cn(
              "rounded-[0.4em] px-[0.6em] py-[0.45em] text-[0.8em]",
              index === 0 ? "bg-white/10 text-white" : "text-white/55",
            )}
          >
            {item}
          </span>
        ))}
      </aside>

      <div className="flex flex-1 flex-col gap-[0.9em] p-[1.2em]">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-[1.2em] font-semibold">Visão geral</p>
            <p className="text-[0.75em] text-[#5b7363]">Indicadores atualizados agora</p>
          </div>
          <span className="rounded-full bg-[#e2f1d3] px-[0.8em] py-[0.3em] text-[0.7em] font-semibold text-[#0f7a34]">
            Tempo real
          </span>
        </div>

        <div className="grid grid-cols-3 gap-[0.7em]">
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="rounded-[0.6em] bg-white p-[0.8em] shadow-sm">
              <p className="text-[0.7em] text-[#5b7363]">{kpi.label}</p>
              <p className="font-display text-[1.25em] font-semibold">{kpi.value}</p>
              <p className="text-[0.65em] font-semibold text-[#059669]">{kpi.trend}</p>
            </div>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-[1.7fr_1fr] gap-[0.7em]">
          <div className="flex flex-col rounded-[0.6em] bg-white p-[0.8em] shadow-sm">
            <p className="text-[0.75em] font-semibold">Desempenho dos processos</p>
            <AreaChart className="mt-[0.4em] w-full flex-1" />
          </div>
          <div className="flex flex-col gap-[0.7em]">
            <div className="flex flex-1 items-center gap-[0.6em] rounded-[0.6em] bg-white p-[0.8em] shadow-sm">
              <DonutChart className="h-[3.2em] w-[3.2em]" />
              <div>
                <p className="font-display text-[1.1em] font-semibold">72%</p>
                <p className="text-[0.65em] text-[#5b7363]">Automatizado</p>
              </div>
            </div>
            <div className="flex-1 rounded-[0.6em] bg-white p-[0.8em] shadow-sm">
              <BarChart className="h-full min-h-[3em]" />
            </div>
          </div>
        </div>

        <div className="rounded-[0.6em] bg-white p-[0.8em] shadow-sm">
          {ROWS.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between border-b border-[#ecf2ea] py-[0.35em] text-[0.72em] last:border-0"
            >
              <span>{row.name}</span>
              <span className="flex items-center gap-[0.4em] font-medium" style={{ color: row.color }}>
                <span className="size-[0.5em] rounded-full" style={{ background: row.color }} />
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LaptopMockup({ className }: { className?: string }) {
  return (
    <div className={cn("@container", className)} aria-hidden="true">
      <div className="text-[clamp(4px,1.45cqw,11px)]">
        <div className="rounded-t-[1.4em] border border-white/15 bg-[#08200f] p-[0.9em] shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)]">
          <div className="overflow-hidden rounded-[0.5em]">
            <DashboardScreen />
          </div>
        </div>
        <div className="relative mx-[-6%] h-[1.6em] rounded-b-[1.2em] bg-gradient-to-b from-[#1d3b28] to-[#0a2414]">
          <span className="absolute top-0 left-1/2 h-[0.5em] w-[16%] -translate-x-1/2 rounded-b-[0.6em] bg-[#0b1a12]" />
        </div>
      </div>
    </div>
  );
}
