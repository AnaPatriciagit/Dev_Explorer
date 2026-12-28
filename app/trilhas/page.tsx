import type { Metadata } from 'next';
import { Lista } from '@/componentes/Lista';
import { ListaDeRotas } from '@/componentes/ListaDeRotas';
import { Pagina } from '@/componentes/Pagina';
import { cursos, engenharia } from '@/lib/dados';

export const metadata: Metadata = { title: 'Trilhas' };

export default function Trilhas() {
  return (
    <Pagina titulo="Escolha seu caminho na tecnologia" intro={<>Não sabe por onde começar? Siga uma rota. Já sabe o que quer aprender? Vá direto aos <a href="#cursos" className="text-acao underline underline-offset-4">cursos</a> ou à <a href="#engenharia" className="text-acao underline underline-offset-4">engenharia de software</a>.</>}>
      <h2 className="mt-12">Rotas</h2>
      <ListaDeRotas />
      <h2 id="cursos" className="mt-14 scroll-mt-6">Cursos e livros gratuitos</h2>
      <Lista itens={cursos.map((c) => ({ titulo: c.nome, detalhe: c.badgeTexto, texto: c.descricao, href: c.link, acao: 'Saber mais' }))} />
      <h2 id="engenharia" className="mt-14 scroll-mt-6">Engenharia de software</h2>
      <p className="mt-3.5">O que muda quando o código deixa de ser só seu: trabalhar em time, testar, projetar e manter no ar.</p>
      <Lista itens={engenharia.map((e) => ({ titulo: e.nome, detalhe: e.badgeTexto, texto: e.descricao, href: e.link, acao: 'Ler' }))} />
    </Pagina>
  );
}
