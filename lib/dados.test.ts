import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { icons } from 'lucide-react';
import { z } from 'zod';
import { comunidade, evento, material, montarRotas, projeto, vaga } from './esquemas.ts';
import { chave, concluida, lerFeito } from './progresso.ts';

const ler = (nome: string) => JSON.parse(readFileSync(new URL(`../dados/${nome}.json`, import.meta.url), 'utf8'));

for (const [nome, esquema, campo] of [
  ['trilhas', material, 'link'],
  ['engenharia', material, 'link'],
  ['consultorias', material, 'link'],
  ['comunidades', comunidade, 'link'],
  ['vagas', vaga, 'link_vaga'],
  ['eventos', evento, 'link'],
  ['projetos', projeto, 'link'],
] as const) {
  test(`${nome}.json está completo e sem link repetido`, () => {
    const itens = z.array(esquema as z.ZodType<Record<string, unknown>>).parse(ler(nome));
    const links = itens.map((i) => i[campo]);
    assert.deepEqual(links.filter((l, i) => links.indexOf(l) !== i), []);
  });
}

test('todo ícone de comunidade existe na Lucide', () => {
  for (const { nome, icone } of ler('comunidades'))
    assert.ok(Object.hasOwn(icons, icone), `${nome}: o ícone "${icone}" não existe. Escolha um em https://lucide.dev/icons`);
});

test('toda rota usa etapas que existem, com o começo e o fim em comum', () => {
  for (const { etapas } of montarRotas(ler('rotas')))
    assert.deepEqual([etapas[0].id, etapas[1].id, etapas.at(-1)?.id], ['logica', 'git', 'contribuir']);
  const quebrado = ler('rotas');
  quebrado.rotas[0].etapas.push('nao-existe');
  assert.throws(() => montarRotas(quebrado), /nao-existe/);
});

test('vídeo da etapa só aceita aula aberta pela playlist no YouTube', () => {
  const rotas = ler('rotas');
  const lista = 'list=PLHz_AreHm4dmSj0MHol_aoNYCSGFqvfXV';
  for (const link of ['https://youtu.be/8mei6uVttho', 'https://www.youtube.com/watch?v=8mei6uVttho', `https://www.youtube.com/playlist?${lista}`, `https://exemplo.com/watch?v=8mei6uVttho&${lista}`]) {
    rotas.etapas.logica.assista.link = link;
    assert.throws(() => montarRotas(rotas), /copie o endereço inteiro/, link);
  }
});

test('projeto recusa link e usuário inválidos', () => {
  const certo = { autor: 'Pessoa', github: 'dev-exemplo', projeto: 'Lista', link: 'https://exemplo.github.io/lista', rota: 'front-end' };
  assert.ok(projeto.safeParse(certo).success);
  for (const errado of [{ link: 'javascript:alert(1)' }, { link: 'http://exemplo.com' }, { github: 'dev--x' }, { github: '-x' }, { autor: ' ' }])
    assert.equal(projeto.safeParse({ ...certo, ...errado }).success, false, JSON.stringify(errado));
});

test('etapa só conclui com todos os critérios marcados', () => {
  const e = { id: 'git', pronto: ['a', 'b'] };
  assert.equal(concluida(e, { [chave('git', 0)]: true }), false);
  assert.equal(concluida(e, { [chave('git', 0)]: true, [chave('git', 1)]: true }), true);
  assert.deepEqual(lerFeito('quebrado'), {});
  assert.deepEqual(lerFeito('null'), {});
});
