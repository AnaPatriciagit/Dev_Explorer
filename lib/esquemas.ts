import { z } from 'zod';

const texto = z.string().trim().min(1);
const link = z.url({ protocol: /^https$/, error: 'O link precisa começar com https://' });

export const material = z.object({ nome: texto, badgeTexto: texto, descricao: texto, link });
export const comunidade = z.object({ nome: texto, plataforma: texto, icone: texto, descricao: texto, link });
export const vaga = z.object({ cargo: texto, empresa: texto, modelo: texto, tecnologias: z.array(texto), link_vaga: link });
export const evento = z.object({ nome: texto, badgeTexto: texto, local: texto, descricao: texto, imagem: link, link });

export const projeto = z.object({
  autor: z.string().trim().min(1, 'Falta o seu nome.'),
  github: z.string().trim().regex(/^[a-z\d](?:-?[a-z\d]){0,38}$/i, 'Confira o usuário do GitHub: só letras, números e hífen.'),
  projeto: z.string().trim().min(1, 'Falta o nome do projeto.'),
  link: z.string().trim().pipe(link),
  rota: texto,
});

const video = z.object({
  titulo: texto,
  canal: texto,
  link: z.string().regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}&list=PL[\w-]{10,}(&|$)/, 'Abra a primeira aula pela playlist, no YouTube, e copie o endereço inteiro.'),
});

const etapa = z.object({
  nome: texto,
  porque: texto,
  estude: z.array(z.object({ titulo: texto, fonte: texto, link })).min(1),
  assista: video.optional(),
  construa: texto,
  pronto: z.array(texto).min(1),
});

const arquivoDeRotas = z.object({
  etapas: z.record(z.string(), etapa),
  rotas: z.array(z.object({ id: texto, nome: texto, texto, etapas: z.array(texto).min(4) })),
});

export function montarRotas(bruto: unknown) {
  const { etapas, rotas } = arquivoDeRotas.parse(bruto);
  return rotas.map((r) => ({
    ...r,
    etapas: r.etapas.map((id) => {
      const e = etapas[id];
      if (!e) throw new Error(`rotas.json: a rota "${r.id}" usa a etapa "${id}", que não existe.`);
      return { id, ...e };
    }),
  }));
}

export type Projeto = z.infer<typeof projeto>;
export type Rota = ReturnType<typeof montarRotas>[number];
export type Etapa = Rota['etapas'][number];
export type Video = z.infer<typeof video>;
