import type { Metadata } from 'next';
import { FormProjeto } from '@/componentes/FormProjeto';
import { Lista } from '@/componentes/Lista';
import { Pagina } from '@/componentes/Pagina';
import { projetos, REPO, rotasProntas } from '@/lib/dados';

export const metadata: Metadata = { title: 'Mural de projetos' };

export default function Mural() {
  return (
    <Pagina titulo="Mural de projetos" intro="Projetos de quem está seguindo as rotas do Dev.Explorer.">
      {projetos.length ? (
        <Lista itens={projetos.map((p) => ({ titulo: p.projeto, detalhe: `${p.autor}, @${p.github}`, texto: `Rota ${rotasProntas.find((r) => r.id === p.rota)?.nome ?? p.rota}`, href: p.link, acao: 'Abrir projeto' }))} />
      ) : (
        <p className="mt-6 font-semibold">O mural ainda está vazio, e o primeiro projeto pode ser o seu.</p>
      )}
      <h2 className="mt-12">Coloque o seu projeto aqui</h2>
      <p className="mt-3">Preencha, copie o resultado e cole no arquivo projetos.json pelo GitHub. Esse é o seu primeiro pull request.</p>
      <FormProjeto rotas={rotasProntas.map(({ id, nome }) => ({ id, nome }))} editar={`${REPO}/edit/main/dados/projetos.json`} />
    </Pagina>
  );
}
