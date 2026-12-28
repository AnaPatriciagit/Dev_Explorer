'use client';

import Link from 'next/link';
import type { Rota } from '@/lib/esquemas';
import { concluida } from '@/lib/progresso';
import { useProgresso } from '@/lib/useProgresso';

type Ponto = [number, number];

const cor = (i: number) => `var(--color-rota-${(i % 4) + 1})`;

// shortcut: no celular cabem 2 rotas lado a lado; com a terceira pronta, trocar por uma rota de cada vez
function posicao(largo: boolean, linha: number, i: number, total: number): Ponto {
  const fim = i === total - 1;
  const meio = (i - 2) / Math.max(1, total - 4);
  if (largo) return [i < 2 ? 58 + i * 139 : fim ? 1021 : 383 + meio * 435, i < 2 ? 142 : fim ? 96 : [50, 142, 238, 322][linha % 4]];
  return [i < 2 || fim ? 24 : 24 + linha * 160, i < 2 ? 26 + i * 66 : fim ? 492 : 200 + meio * 198];
}

const liga = (largo: boolean, [x1, y1]: Ponto, [x2, y2]: Ponto) =>
  largo ? `C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}` : `C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;

function Desenho({ rotas, largo, className }: { rotas: Rota[]; largo: boolean; className: string }) {
  const { feito } = useProgresso();
  const prontas = rotas.map((r, linha) => ({ r, linha })).filter(({ r }) => r.etapas.length);
  const abertas = rotas.map((r, linha) => ({ r, linha })).filter(({ r }) => !r.etapas.length);
  const vistos = new Set<string>();

  return (
    <svg viewBox={largo ? '0 0 1100 350' : '0 0 340 520'} role="group" aria-label="Mapa das rotas" className={className}>
      {largo && abertas.map(({ r, linha }) => {
        const y = posicao(true, linha, 2, 7)[1];
        return (
          <g key={r.id}>
            <path d={`M197 142${liga(true, [197, 142], [383, y])}H528`} fill="none" stroke={cor(linha)} strokeWidth={5} strokeDasharray="3 12" strokeLinecap="round" />
            <text x={546} y={y + 6} className="fill-white text-base font-semibold">
              <tspan fill={cor(linha)} className="font-extrabold">{r.nome}</tspan>
              <tspan dx={8}>procura quem escreva as etapas</tspan>
            </text>
          </g>
        );
      })}
      {prontas.toReversed().map(({ r, linha }) => {
        const pontos = r.etapas.map((_, i) => posicao(largo, linha, i, r.etapas.length));
        const d = `M${pontos[0].join(' ')}${pontos.slice(1).map((p, i) => liga(largo, pontos[i], p)).join('')}`;
        return <path key={r.id} d={d} pathLength={1} strokeDasharray={1} fill="none" stroke={cor(linha)} strokeWidth={7} className="animate-tracar" />;
      })}
      {prontas.map(({ r, linha }) => {
        const [x, y] = posicao(largo, linha, 2, r.etapas.length);
        return (
          <g key={r.id}>
            <text x={largo ? x - 12 : x + 24} y={y - (largo ? 22 : 28)} fill={cor(linha)} className="text-base font-extrabold">{r.nome}</text>
            {r.etapas.map((e, i) => {
              if (vistos.has(e.id)) return null;
              vistos.add(e.id);
              const [cx, cy] = posicao(largo, linha, i, r.etapas.length);
              const fim = i === r.etapas.length - 1;
              const ok = concluida(e, feito);
              return (
                <Link key={e.id} href={`/trilhas/${r.id}#${e.id}`} aria-label={`${e.nome}, rota ${r.nome}${ok ? ', concluída' : ''}`} className="group">
                  <circle cx={cx} cy={cy} r={22} fill="transparent" />
                  <circle cx={cx} cy={cy} r={fim ? 15 : 11} fill={ok ? cor(linha) : '#fff'} stroke="#1b1638" className="stroke-4 transition-[stroke-width] duration-200 group-hover:stroke-7" />
                  {ok && <path d={`M${cx - 5} ${cy}l4 4 6-8`} fill="none" stroke="#1b1638" strokeWidth={3} />}
                  <text {...(largo ? { x: cx, y: cy + (fim ? 40 : 34), textAnchor: 'middle' as const } : { x: cx + 24, y: cy + 6 })} className="fill-white text-base font-semibold">{e.nome}</text>
                </Link>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export function Mapa({ rotas }: { rotas: Rota[] }) {
  return (
    <div className="mt-7">
      <Desenho rotas={rotas} largo className="hidden w-full lg:block" />
      <Desenho rotas={rotas} largo={false} className="w-full max-w-md lg:hidden" />
    </div>
  );
}
