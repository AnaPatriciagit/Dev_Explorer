'use client';

import { useState } from 'react';
import { projeto, type Projeto } from '@/lib/esquemas';

const campos = [
  ['autor', 'Seu nome', ''],
  ['github', 'Usuário no GitHub', 'seu-usuario'],
  ['projeto', 'Nome do projeto', 'Lista de compras'],
  ['link', 'Link do projeto no ar', 'https://'],
] as const;

const estiloCampo = 'min-h-12 w-full rounded-md border-2 border-apoio bg-fundo px-3 text-base font-normal';

export function FormProjeto({ rotas, editar }: { rotas: { id: string; nome: string }[]; editar: string }) {
  const [dados, setDados] = useState<Projeto>({ autor: '', github: '', projeto: '', link: '', rota: rotas[0].id });
  const [aviso, setAviso] = useState('');
  const json = JSON.stringify(dados, null, 2);

  const mudar = (campo: keyof Projeto, valor: string) => {
    setDados({ ...dados, [campo]: valor });
    setAviso('');
  };

  async function copiar(ev: React.FormEvent) {
    ev.preventDefault();
    const r = projeto.safeParse(dados);
    if (!r.success) return setAviso(r.error.issues[0].message);
    try {
      await navigator.clipboard.writeText(JSON.stringify(r.data, null, 2));
      setAviso('Copiado. Agora cole no projetos.json.');
    } catch {
      setAviso('Selecione o texto do quadro e copie.');
    }
  }

  return (
    <form onSubmit={copiar} noValidate className="mt-7 grid items-start gap-[clamp(1.75rem,5vw,4rem)] md:grid-cols-2">
      <div className="grid gap-4">
        {campos.map(([id, rotulo, exemplo]) => (
          <label key={id} className="grid gap-1 font-semibold">
            {rotulo}
            <input className={estiloCampo} type={id === 'link' ? 'url' : 'text'} name={id} placeholder={exemplo} value={dados[id]} onChange={(ev) => mudar(id, ev.target.value)} />
          </label>
        ))}
        <label className="grid gap-1 font-semibold">
          Rota
          <select className={estiloCampo} name="rota" value={dados.rota} onChange={(ev) => mudar('rota', ev.target.value)}>
            {rotas.map((r) => <option key={r.id} value={r.id}>{r.nome}</option>)}
          </select>
        </label>
      </div>
      <div>
        <div className="rounded-md bg-campo p-6 text-white">
          <h3 className="wrap-anywhere">{dados.projeto || 'Nome do projeto'}</h3>
          <p className="mt-2 wrap-anywhere">{dados.autor || 'Seu nome'}, rota {rotas.find((r) => r.id === dados.rota)?.nome}</p>
          <p className="mt-1 wrap-anywhere">{dados.link || 'https://'}</p>
        </div>
        <pre tabIndex={0} aria-label="Item para o projetos.json" className="my-4 overflow-x-auto rounded-md bg-suave p-4 text-[15px]">{json}</pre>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button className="botao">Copiar</button>
          <a className="flex min-h-11 items-center text-acao underline underline-offset-4" href={editar} target="_blank" rel="noreferrer">Abrir projetos.json no GitHub</a>
        </div>
        <p role="status" className="mt-3 min-h-6 font-semibold">{aviso}</p>
      </div>
    </form>
  );
}
