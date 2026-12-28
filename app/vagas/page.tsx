import type { Metadata } from 'next';
import { Lista } from '@/componentes/Lista';
import { Pagina } from '@/componentes/Pagina';
import { vagas } from '@/lib/dados';

export const metadata: Metadata = { title: 'Vagas' };

export default function Vagas() {
  return (
    <Pagina titulo="Onde encontrar vagas" intro="Plataformas e portais com vagas reais de emprego, estágio e voluntariado em tecnologia.">
      <Lista itens={vagas.map((v) => ({ titulo: v.empresa, detalhe: v.modelo, texto: `${v.cargo}. Foco: ${v.tecnologias.join(', ')}.`, href: v.link_vaga, acao: 'Ver vagas' }))} />
    </Pagina>
  );
}
