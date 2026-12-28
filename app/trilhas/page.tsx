import type { Metadata } from 'next';
import { Lista } from '@/componentes/Lista';
import { ListaDeRotas } from '@/componentes/ListaDeRotas';
import { Pagina } from '@/componentes/Pagina';
import { cursos } from '@/lib/dados';

export const metadata: Metadata = { title: 'Trilhas' };

export default function Trilhas() {
  return (
    <Pagina titulo="Escolha seu caminho na tecnologia" intro="Não sabe por onde começar? Siga uma rota. Já sabe o que quer aprender? Vá direto aos cursos.">
      <h2 className="mt-12">Rotas</h2>
      <ListaDeRotas />
      <h2 className="mt-14">Cursos gratuitos</h2>
      <Lista itens={cursos.map((c) => ({ titulo: c.nome, detalhe: c.badgeTexto, texto: c.descricao, href: c.link, acao: 'Saber mais' }))} />
    </Pagina>
  );
}
