import type { Metadata } from 'next';
import { Lista } from '@/componentes/Lista';
import { Pagina } from '@/componentes/Pagina';
import { consultorias, vagas } from '@/lib/dados';

export const metadata: Metadata = { title: 'Vagas' };

export default function Vagas() {
  return (
    <Pagina titulo="Onde encontrar vagas" intro={<>Plataformas e portais com vagas reais de emprego, estágio e voluntariado em tecnologia. Veja também as <a href="#consultorias" className="text-acao underline underline-offset-4">consultorias</a>.</>}>
      <Lista itens={vagas.map((v) => ({ titulo: v.empresa, detalhe: v.modelo, texto: `${v.cargo}. Foco: ${v.tecnologias.join(', ')}.`, href: v.link_vaga, acao: 'Ver vagas' }))} />
      <h2 id="consultorias" className="mt-14 scroll-mt-6">Consultorias de tecnologia</h2>
      <p className="mt-3.5">Empresas que fazem projetos de tecnologia para outras empresas. As primeiras da lista têm programa para quem está começando; confira as datas no site de cada uma.</p>
      <Lista itens={consultorias.map((c) => ({ titulo: c.nome, detalhe: c.badgeTexto, texto: c.descricao, href: c.link, acao: 'Ver carreiras' }))} />
    </Pagina>
  );
}
