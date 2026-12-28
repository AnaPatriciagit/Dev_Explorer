import { LoaderCircle, Play } from 'lucide-react';
import { useState } from 'react';
import type { Video } from '@/lib/esquemas';

const focar = (quadro: HTMLIFrameElement | null) => quadro?.focus();

export function Assista({ titulo, canal, link, aberto, abrir }: Video & { aberto: boolean; abrir: () => void }) {
  const [pronto, setPronto] = useState(false);
  const endereco = new URL(link).searchParams;
  const aula = endereco.get('v');

  return (
    <>
      <div className="relative mt-3 h-50 max-w-xl sm:aspect-video sm:h-auto">
        {!(aberto && pronto) && (
          <button type="button" aria-label={`Assistir ${titulo}`} aria-busy={aberto} disabled={aberto} onClick={() => { setPronto(false); abrir(); }} className="group/capa relative grid size-full cursor-pointer place-items-center overflow-hidden rounded-md bg-suave">
            <img src={`https://i.ytimg.com/vi/${aula}/hqdefault.jpg`} alt="" loading="lazy" className="absolute -top-[17%] h-[134%] w-full object-cover transition-transform duration-500 group-hover/capa:scale-105" />
            <span className="relative grid size-16 place-items-center rounded-full bg-campo text-white transition-transform duration-200 group-hover/capa:scale-110">
              {aberto ? <LoaderCircle className="size-8 animate-spin" /> : <Play className="size-7 fill-current" />}
            </span>
          </button>
        )}
        {aberto && (
          <iframe
            ref={focar}
            className={`absolute inset-0 size-full rounded-md ${pronto ? '' : 'opacity-0'}`}
            src={`https://www.youtube-nocookie.com/embed/${aula}?list=${endereco.get('list')}&autoplay=1`}
            title={titulo}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setPronto(true)}
          />
        )}
      </div>
      <p className="mt-2"><a className="text-acao underline underline-offset-4" href={link} target="_blank" rel="noreferrer">{titulo}</a> ({canal}, no YouTube)</p>
    </>
  );
}
