import { cn } from "@/lib/cn";
import { Sparkline } from "./charts";

const ITEMS = [
  { label: "Nova solicitação", time: "agora", color: "#16a34a" },
  { label: "Processo aprovado", time: "5 min", color: "#10b981" },
  { label: "Relatório gerado", time: "12 min", color: "#0b5d2c" },
];

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div className={cn("@container", className)} aria-hidden="true">
      <div className="text-[clamp(4px,6.5cqw,12px)]">
        <div className="rounded-[2.4em] border border-white/20 bg-[#08200f] p-[0.55em] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]">
          <div className="relative flex aspect-[9/19] flex-col gap-[0.9em] overflow-hidden rounded-[1.9em] bg-[#0b1a12] px-[1em] pt-[2.2em] pb-[1em] text-white">
            <span className="absolute top-[0.7em] left-1/2 h-[0.9em] w-[34%] -translate-x-1/2 rounded-full bg-black" />
            <div>
              <p className="text-[0.75em] text-white/60">Olá, equipe</p>
              <p className="font-display text-[1.15em] font-semibold">Resumo do dia</p>
            </div>
            <div className="bg-brand-gradient rounded-[1em] p-[0.9em]">
              <p className="text-[0.7em] text-white/80">Processos ativos</p>
              <p className="font-display text-[1.6em] font-bold">248</p>
              <Sparkline className="mt-[0.3em] h-[1.8em] w-full" color="#ffffff" />
            </div>
            <div className="flex flex-col gap-[0.5em]">
              {ITEMS.map((item) => (
                <div key={item.label} className="flex items-center gap-[0.6em] rounded-[0.8em] bg-white/5 p-[0.6em]">
                  <span className="size-[0.7em] shrink-0 rounded-full" style={{ background: item.color }} />
                  <span className="flex-1 text-[0.72em]">{item.label}</span>
                  <span className="text-[0.62em] text-white/50">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
