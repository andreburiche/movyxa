"use client";

import { useEffect, useId, useRef } from "react";

/**
 * "Fio Movyxa": uma fita verde (a mesma do símbolo M) que percorre a lateral da página
 * e se desenha conforme a rolagem, ligando cada seção. Cada título de seção ([data-thread])
 * vira um nó que acende quando o fio chega até ele.
 * Deve ficar dentro de um ancestral `relative` que envolve todas as seções.
 */
export function ScrollThread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const nodesRef = useRef<SVGGElement>(null);
  const gradientId = useId();
  const glowId = useId();

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const track = trackRef.current;
    const head = headRef.current;
    const nodesGroup = nodesRef.current;
    const wrapper = svg?.parentElement;
    if (!svg || !path || !track || !head || !nodesGroup || !wrapper) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let length = 0;
    let nodes: { y: number; el: SVGGElement }[] = [];
    let ticking = false;

    const build = () => {
      const width = wrapper.clientWidth;
      const height = wrapper.scrollHeight;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      svg.style.height = `${height}px`;

      const top = wrapper.getBoundingClientRect().top + window.scrollY;
      // Encosta o fio na margem do conteúdo (à esquerda dos selos alinhados à esquerda).
      const lefts = Array.from(wrapper.querySelectorAll<HTMLElement>("[data-thread]"))
        .map((el) => el.getBoundingClientRect().left - wrapper.getBoundingClientRect().left)
        .filter((left) => left > 0);
      const contentLeft = lefts.length ? Math.min(...lefts) : 60;
      const x = Math.max(18, contentLeft - 30);
      const swing = width >= 1024 ? 14 : 4;

      const anchors = Array.from(wrapper.querySelectorAll<HTMLElement>("[data-thread]"))
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top + window.scrollY - top + rect.height / 2;
        })
        .filter((y) => y > 0)
        .sort((a, b) => a - b);

      const points = [{ y: 0 }, ...anchors.map((y) => ({ y })), { y: height }];
      let d = `M ${x} 0`;
      for (let i = 1; i < points.length; i++) {
        const y0 = points[i - 1].y;
        const y1 = points[i].y;
        const side = i % 2 === 0 ? 1 : -1;
        const cx = x + swing * side;
        d += ` C ${cx} ${y0 + (y1 - y0) * 0.35}, ${x - swing * side} ${y0 + (y1 - y0) * 0.65}, ${x} ${y1}`;
      }
      path.setAttribute("d", d);
      track.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;

      nodesGroup.replaceChildren();
      nodes = anchors.map((y) => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", "thread-node");
        g.setAttribute("transform", `translate(${x} ${y})`);
        g.innerHTML = '<circle r="11" class="thread-node-halo"/><circle r="5" class="thread-node-dot"/>';
        nodesGroup.appendChild(g);
        return { y, el: g };
      });
      update();
    };

    const update = () => {
      ticking = false;
      const rect = wrapper.getBoundingClientRect();
      const reach = window.innerHeight * 0.62 - rect.top;
      const progress = reduceMotion ? 1 : Math.min(1, Math.max(0, reach / rect.height));
      path.style.strokeDashoffset = `${length * (1 - progress)}`;

      const point = path.getPointAtLength(length * progress);
      head.setAttribute("transform", `translate(${point.x} ${point.y})`);
      head.style.opacity = progress > 0.002 && progress < 0.998 ? "1" : "0";

      for (const node of nodes) {
        node.el.classList.toggle("is-active", reduceMotion || node.y <= point.y + 2);
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    build();
    const resizeObserver = new ResizeObserver(() => requestAnimationFrame(build));
    resizeObserver.observe(wrapper);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", build);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", build);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      className="scroll-thread pointer-events-none absolute max-lg:hidden inset-x-0 top-0 z-30 w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#d6f74a" />
          <stop offset="0.35" stopColor="#5fdc3c" />
          <stop offset="0.7" stopColor="#1fb54a" />
          <stop offset="1" stopColor="#c8f031" />
        </linearGradient>
        <filter id={glowId} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path ref={trackRef} fill="none" stroke="rgb(31 181 74 / 0.16)" strokeWidth="2" />
      <path
        ref={pathRef}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g ref={nodesRef} />
      <g ref={headRef} style={{ opacity: 0 }}>
        <circle r="14" fill="#c8f031" opacity="0.55" filter={`url(#${glowId})`} />
        <circle r="6" fill="#d6f74a" />
        <circle r="2.5" fill="#04170d" />
      </g>
    </svg>
  );
}
