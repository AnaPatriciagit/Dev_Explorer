import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';

export type Item = { titulo: string; detalhe: string; texto: string; href: string; acao: string; icone?: LucideIcon; imagem?: string };

export function Lista({ itens }: { itens: Item[] }) {
  return (
    <ul className="mt-7 border-t border-linha">
      {itens.map((i) => (
        <li key={i.titulo} className="grid items-center gap-x-8 gap-y-2 border-b border-linha py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)_8.5rem]">
          <div className="flex items-center gap-4">
            {i.imagem && <img src={i.imagem} alt="" width={112} height={74} loading="lazy" className="h-[74px] w-28 shrink-0 rounded object-cover" />}
            {i.icone && <i.icone className="size-8 shrink-0 text-acao" />}
            <div>
              <h3>{i.titulo}</h3>
              <p className="mt-1 text-[15px] text-apoio">{i.detalhe}</p>
            </div>
          </div>
          <p>{i.texto}</p>
          <Link
            href={i.href}
            {...(i.href.startsWith('https:') && { target: '_blank', rel: 'noreferrer' })}
            className="flex min-h-11 items-center font-semibold text-acao md:justify-self-end underline underline-offset-4 transition-[text-underline-offset] duration-200 hover:underline-offset-8"
          >
            {i.acao}<span className="sr-only">: {i.titulo}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
