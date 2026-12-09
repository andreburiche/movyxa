import type { CSSProperties } from "react";
import { Rocket, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const BARS = [38, 52, 44, 63, 58, 76, 88];

/** Composição decorativa de cards em vidro que flutuam sobre o vídeo do hero (somente desktop). */
export function HeroCards() {
  return (
    <div aria-hidden="true" className="relative hidden h-[440px] lg:block">
      <div className="absolute top-1/2 left-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2 animate-[spin-slow_40s_linear_infinite] rounded-full border border-dashed border-white/15" />
      <div className="absolute top-1/2 left-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(31_181_74/0.45),transparent_70%)] blur-2xl" />

      {/* Card: projeto em andamento */}
      <div className="anim-fade-up absolute top-2 right-0 w-[300px]" style={delay(500)}>
        <div className="glass animate-float rounded-2xl p-5 shadow-[0_30px_60px_-25px_rgb(0_0_0/0.8)]">
          <div className="flex items-center gap-3">
            <span className="bg-lime inline-flex size-10 items-center justify-center rounded-xl text-surface-darker">
              <Rocket className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Projeto em andamento</p>
              <p className="text-xs text-text-inverse-muted">Etapa 3 de 5: desenvolvimento</p>
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="bg-brand-gradient h-full origin-left animate-[progress-fill_2.4s_cubic-bezier(0.22,1,0.36,1)_0.9s_both] rounded-full"
              style={{ "--p": 0.78 } as CSSProperties}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-text-inverse-muted">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" /> No prazo
            </span>
            <span className="flex -space-x-2">
              {["#16a34a", "#0b5d2c", "#9ad21c"].map((color) => (
                <span
                  key={color}
                  className="size-6 rounded-full border-2 border-surface-darker"
                  style={{ background: color }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>

      {/* Card: gráfico */}
      <div className="anim-fade-up absolute top-[170px] left-0 w-[270px]" style={delay(700)}>
        <div className="glass animate-float-delayed rounded-2xl p-5 shadow-[0_30px_60px_-25px_rgb(0_0_0/0.8)]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-white">Eficiência operacional</p>
            <TrendingUp className="size-4 text-success" />
          </div>
          <div className="mt-4 flex h-24 items-end gap-2">
            {BARS.map((height, index) => (
              <span
                key={index}
                className="flex-1 origin-bottom animate-[grow-bar_1.2s_cubic-bezier(0.22,1,0.36,1)_both] rounded-t-md bg-[linear-gradient(180deg,#c8f031,#16a34a)]"
                style={{ height: `${height}%`, animationDelay: `${1000 + index * 90}ms` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Selos */}
      <div className="anim-fade-up absolute right-6 bottom-6" style={delay(900)}>
        <p className="glass animate-float flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white">
          <ShieldCheck className="size-4 text-accent" /> Segurança & LGPD
        </p>
      </div>
      <div className="anim-fade-up absolute top-[70px] left-2" style={delay(1100)}>
        <p className="glass animate-float-delayed flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white">
          <Sparkles className="size-4 text-[#3ccb62]" /> IA integrada
        </p>
      </div>
    </div>
  );
}
