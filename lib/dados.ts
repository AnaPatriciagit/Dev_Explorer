import { z } from 'zod';
import comunidadesJson from '@/dados/comunidades.json';
import eventosJson from '@/dados/eventos.json';
import projetosJson from '@/dados/projetos.json';
import rotasJson from '@/dados/rotas.json';
import cursosJson from '@/dados/trilhas.json';
import vagasJson from '@/dados/vagas.json';
import { comunidade, curso, evento, montarRotas, projeto, vaga } from './esquemas';

export const REPO = 'https://github.com/AnaPatriciagit/Dev_Explorer';

export const cursos = z.array(curso).parse(cursosJson);
export const comunidades = z.array(comunidade).parse(comunidadesJson);
export const vagas = z.array(vaga).parse(vagasJson);
export const eventos = z.array(evento).parse(eventosJson);
export const projetos = z.array(projeto).parse(projetosJson);
export const rotas = montarRotas(rotasJson);
export const rotasProntas = rotas.filter((r) => r.etapas.length);
