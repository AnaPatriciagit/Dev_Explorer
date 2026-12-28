'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Rota } from '@/lib/esquemas';
import { concluida } from '@/lib/progresso';
import { useProgresso } from '@/lib/useProgresso';

type Ponto = [number, number];
type Linha = { rota: Rota; cor: string; pontos: Ponto[] };

const TOPO = 48;
const ENTRE = 91;

const cor = (i: number) => `var(--color-rota-${(i % 4) + 1})`;

function pontosLargos({ etapas }: Rota, linha: number, rotas: number): Ponto[] {
  const centro = TOPO + ((rotas - 1) * ENTRE) / 2;
  const fim = etapas.length - 1;
  return etapas.map((_, i) => {
    if (i < 2) return [58 + i * 122, centro];
    if (i === fim) return [905, centro];
    return [400 + ((i - 2) / Math.max(1, fim - 3)) * 360, TOPO + linha * ENTRE];
  });
}

const liga = ([x1, y1]: Ponto, [x2, y2]: Ponto) => `C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;

function Desenho({ linhas, largo, altura, className }: { linhas: Linha[]; largo?: boolean; altura: number; className: string }) {
  const { feito } = useProgresso();
  const vistos = new Set<string>();

  return (
    <svg viewBox={`0 0 ${largo ? 1100 : 340} ${altura}`} role="group" aria-label="Mapa das rotas" className={className}>
      {linhas.toReversed().map(({ rota, cor, pontos }) => (
        <path key={rota.id} d={`M${pontos[0].join(' ')}${pontos.slice(1).map((p, i) => liga(pontos[i], p)).join('')}`} pathLength={1} strokeDasharray={1} fill="none" stroke={cor} strokeWidth={7} className="animate-tracar" />
      ))}
      {linhas.map(({ rota, cor, pontos }) => (
        <g key={rota.id}>
          {largo && <text x={pontos[2][0] - 12} y={pontos[2][1] - 22} fill={cor} className="text-base font-extrabold">{rota.nome}</text>}
          {rota.etapas.map((e, i) => {
            const [cx, cy] = pontos[i];
            if (vistos.has(`${cx},${cy}`)) return null;
            vistos.add(`${cx},${cy}`);
            const fim = i === rota.etapas.length - 1;
            const ok = concluida(e, feito);
            return (
              <Link key={e.id} href={`/trilhas/${rota.id}#${e.id}`} aria-label={`${e.nome}, rota ${rota.nome}${ok ? ', concluída' : ''}`} className="group">
                <circle cx={cx} cy={cy} r={22} fill="transparent" />
                <circle cx={cx} cy={cy} r={fim ? 15 : 11} fill={ok ? cor : '#fff'} stroke="#1b1638" className="stroke-4 transition-[stroke-width] duration-200 group-hover:stroke-7" />
                {ok && <path d={`M${cx - 5} ${cy}l4 4 6-8`} fill="none" stroke="#1b1638" strokeWidth={3} />}
                <text {...(largo && !fim ? { x: cx, y: cy + 34, textAnchor: 'middle' as const } : { x: cx + 26, y: cy + 6 })} className="fill-white text-base font-semibold">{e.nome}</text>
              </Link>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export function Mapa({ rotas }: { rotas: Rota[] }) {
  const [atual, setAtual] = useState(0);
  const rota = rotas[atual];

  return (
    <div className="mt-7">
      <Desenho largo linhas={rotas.map((r, i) => ({ rota: r, cor: cor(i), pontos: pontosLargos(r, i, rotas.length) }))} altura={TOPO * 2 + (rotas.length - 1) * ENTRE} className="hidden w-full lg:block" />
      <div className="lg:hidden">
        <div role="group" aria-label="Rota mostrada no mapa" className="mb-4 flex flex-wrap gap-x-5">
          {rotas.map((r, i) => (
            <button key={r.id} type="button" aria-pressed={i === atual} onClick={() => setAtual(i)} style={{ color: cor(i) }} className="min-h-11 cursor-pointer border-b-4 border-transparent font-extrabold transition-colors duration-200 aria-pressed:border-current">
              {r.nome}
            </button>
          ))}
        </div>
        <Desenho key={rota.id} linhas={[{ rota, cor: cor(atual), pontos: rota.etapas.map((_, i) => [24, 26 + i * 62]) }]} altura={rota.etapas.length * 62} className="w-full max-w-md" />
      </div>
    </div>
  );
}
