import { z } from 'zod';
import comunidadesJson from '@/dados/comunidades.json';
import consultoriasJson from '@/dados/consultorias.json';
import engenhariaJson from '@/dados/engenharia.json';
import eventosJson from '@/dados/eventos.json';
import projetosJson from '@/dados/projetos.json';
import rotasJson from '@/dados/rotas.json';
import cursosJson from '@/dados/trilhas.json';
import vagasJson from '@/dados/vagas.json';
import { comunidade, evento, material, montarRotas, projeto, vaga } from './esquemas';

export const REPO = 'https://github.com/AnaPatriciagit/Dev_Explorer';

export const cursos = z.array(material).parse(cursosJson);
export const engenharia = z.array(material).parse(engenhariaJson);
export const consultorias = z.array(material).parse(consultoriasJson);
export const comunidades = z.array(comunidade).parse(comunidadesJson);
export const vagas = z.array(vaga).parse(vagasJson);
export const eventos = z.array(evento).parse(eventosJson);
export const projetos = z.array(projeto).parse(projetosJson);
export const rotas = montarRotas(rotasJson);
export const rotasProntas = rotas.filter((r) => r.etapas.length);
