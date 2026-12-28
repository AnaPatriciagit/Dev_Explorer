import Link from 'next/link';
import { Curvas } from '@/componentes/Curvas';
import { ListaDeRotas } from '@/componentes/ListaDeRotas';
import { Mapa } from '@/componentes/Mapa';
import { REPO, rotas } from '@/lib/dados';

const ajudas = [
  ['Mostre seu projeto', 'Terminou uma etapa? Coloque o que você fez no mural, com o link e o seu GitHub.', '/mural', 'Preencher o cadastro'],
  ['Indique um link', 'Conhece um curso, uma comunidade ou um evento bom? É só acrescentar um item no arquivo JSON.', REPO, 'Abrir o repositório'],
  ['Escreva uma rota', 'Falta a sua área, como mobile ou jogos? Conte por onde começar e que projeto fazer em cada etapa.', `${REPO}/issues`, 'Propor uma rota'],
];

export default function Inicio() {
  return (
    <>
      <section className="relative overflow-hidden bg-campo text-white">
        <Curvas />
        <div className="faixa relative pt-[clamp(1.75rem,4vw,3.25rem)] pb-6">
          <h1 className="max-w-[18ch]">Um caminho claro para começar em tecnologia</h1>
          <p className="mt-3.5 max-w-[52ch] text-[19px]">Escolha uma rota, faça um projeto em cada etapa e termine com a sua primeira contribuição open source. Tudo de graça.</p>
          <Link className="botao mt-5 bg-white text-[#2f2391]" href="/trilhas/front-end">Começar pelo front-end</Link>
          <Mapa rotas={rotas} />
        </div>
      </section>
      <section className="faixa py-[clamp(2.25rem,5vw,4.25rem)]">
        <h2>Escolha a sua rota</h2>
        <p className="mt-3">As duas primeiras etapas valem para todas. Se mudar de ideia depois, você não perde o que já fez.</p>
        <ListaDeRotas />
      </section>
      <section className="bg-suave">
        <div className="faixa py-[clamp(2.25rem,5vw,4.25rem)]">
          <h2>O que é o projeto?</h2>
          <p className="mt-3">O Dev.Explorer nasceu para dar aquele empurrãozinho em quem está começando na tecnologia. Ele é 100% open source: qualquer pessoa pode ajudar a construir a plataforma. Bora fechar a sua primeira contribuição com a gente?</p>
          <div className="mt-8 grid gap-9 md:grid-cols-3">
            {ajudas.map(([titulo, texto, href, acao]) => (
              <div key={titulo}>
                <h3>{titulo}</h3>
                <p className="mt-2">{texto}</p>
                <Link href={href} className="mt-1 inline-flex min-h-11 items-center font-semibold text-acao underline underline-offset-4">{acao}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
