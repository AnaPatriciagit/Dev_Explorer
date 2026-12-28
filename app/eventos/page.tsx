import type { Metadata } from 'next';
import { Lista } from '@/componentes/Lista';
import { Pagina } from '@/componentes/Pagina';
import { eventos } from '@/lib/dados';

export const metadata: Metadata = { title: 'Eventos' };

export default function Eventos() {
  return (
    <Pagina titulo="Eventos e conferências" intro="As datas mudam todo ano. Confira no site oficial antes de se programar.">
      <Lista itens={eventos.map((e) => ({ titulo: e.nome, detalhe: `${e.badgeTexto}, ${e.local}`, texto: e.descricao, href: e.link, imagem: e.imagem, acao: 'Site oficial' }))} />
    </Pagina>
  );
}
