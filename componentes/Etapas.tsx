'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import type { Rota } from '@/lib/esquemas';
import { chave, concluida } from '@/lib/progresso';
import { useProgresso } from '@/lib/useProgresso';
import { Assista } from './Assista';

export function Etapas({ rota, outras }: { rota: Rota; outras: { id: string; nome: string }[] }) {
  const { feito, marcar } = useProgresso();
  const [aberta, setAberta] = useState('');
  const total = rota.etapas.length;
  const prontas = rota.etapas.filter((e) => concluida(e, feito)).length;
  const falta = rota.etapas.find((e) => !concluida(e, feito));

  return (
    <div className="faixa grid items-start gap-x-[clamp(1.75rem,5vw,4.5rem)] gap-y-10 py-[clamp(2.25rem,5vw,4.25rem)] md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div className="md:sticky md:top-6">
        <h1>{rota.nome}</h1>
        <p className="mt-3">{rota.texto}</p>
        <div role="progressbar" aria-label="Progresso na rota" aria-valuemin={0} aria-valuemax={total} aria-valuenow={prontas} className="mt-6 h-3 overflow-hidden rounded-full bg-linha">
          <motion.div className="h-full origin-left bg-acao" initial={false} animate={{ scaleX: prontas / total }} transition={{ type: 'spring', bounce: 0.2, duration: 0.7 }} />
        </div>
        <p className="mt-3">{prontas} de {total} etapas concluídas</p>
        {falta ? <a className="botao mt-5" href={`#${falta.id}`}>Ir para {falta.nome}</a> : <Link className="botao mt-5" href="/mural">Mandar projeto para o mural</Link>}
        <p className="mt-4 text-[15px] text-apoio">Seu progresso fica só neste navegador.</p>
        <nav aria-label="Outras rotas" className="mt-2 flex flex-wrap items-center gap-x-4">
          Outras rotas:
          {outras.map((o) => (
            <Link key={o.id} href={`/trilhas/${o.id}`} className="flex min-h-11 items-center text-acao underline underline-offset-4">{o.nome}</Link>
          ))}
        </nav>
      </div>

      <ol>
        {rota.etapas.map((e, i) => {
          const ok = concluida(e, feito);
          return (
            <li key={e.id} id={e.id} className="group relative pb-12 pl-14">
              <span aria-hidden className={`absolute top-1 -bottom-1 left-[17px] w-1 transition-colors duration-500 group-last:hidden ${ok ? 'bg-acao' : 'bg-linha'}`} />
              <motion.span
                key={String(ok)}
                aria-hidden
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5, duration: 0.5 }}
                className={`absolute -top-1.5 left-0 grid size-[38px] place-items-center rounded-full border-4 leading-none font-extrabold ${ok ? 'border-acao bg-acao text-fundo' : 'border-linha bg-fundo'}`}
              >
                {i + 1}
              </motion.span>
              <h2 className="text-[1.375rem]">{e.nome}</h2>
              <p className="mt-2">{e.porque}</p>
              <h3 className="mt-5 text-[17px]">Estude</h3>
              <ul className="mt-1 list-disc pl-5">
                {e.estude.map((m) => (
                  <li key={m.link}><a className="text-acao underline underline-offset-4" href={m.link} target="_blank" rel="noreferrer">{m.titulo}</a> ({m.fonte})</li>
                ))}
              </ul>
              {e.assista && (
                <>
                  <h3 className="mt-5 text-[17px]">Assista</h3>
                  <Assista {...e.assista} aberto={aberta === e.id} abrir={() => setAberta(e.id)} />
                </>
              )}
              <h3 className="mt-5 text-[17px]">Construa</h3>
              <p className="mt-1">{e.construa}</p>
              <h3 className="mt-5 text-[17px]">Siga em frente quando</h3>
              {e.pronto.map((t, k) => (
                <label key={t} className="flex cursor-pointer items-start gap-3 py-2.5">
                  <input type="checkbox" className="size-6 shrink-0 accent-acao" checked={feito[chave(e.id, k)] ?? false} onChange={(ev) => marcar(chave(e.id, k), ev.target.checked)} />
                  {t}
                </label>
              ))}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
