'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const paginas = [
  ['/trilhas', 'Trilhas'],
  ['/comunidades', 'Comunidades'],
  ['/vagas', 'Vagas'],
  ['/eventos', 'Eventos'],
  ['/mural', 'Mural'],
] as const;

export function Topo() {
  const caminho = usePathname();
  return (
    <header className="faixa flex flex-wrap items-center justify-between gap-x-7 py-2.5">
      <Link href="/" className="text-2xl font-extrabold">Dev.Explorer</Link>
      <nav aria-label="Principal" className="flex flex-wrap gap-x-3 text-[15px] font-semibold sm:gap-x-5 sm:text-[17px]">
        {paginas.map(([href, nome]) => {
          const atual = caminho.startsWith(href);
          return (
            <Link key={href} href={href} aria-current={atual ? 'page' : undefined} className="relative flex min-h-11 items-center">
              {nome}
              {atual && <motion.span layoutId="marca" className="absolute inset-x-0 bottom-1 h-[3px] rounded-full bg-acao" />}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
