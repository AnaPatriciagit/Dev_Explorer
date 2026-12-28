import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Etapas } from '@/componentes/Etapas';
import { rotasProntas } from '@/lib/dados';

type Props = { params: Promise<{ rota: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => rotasProntas.map((r) => ({ rota: r.id }));

const achar = async ({ params }: Props) => {
  const { rota } = await params;
  return rotasProntas.find((r) => r.id === rota) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { nome, texto } = await achar(props);
  return { title: `Rota ${nome}`, description: texto };
}

export default async function PaginaDaRota(props: Props) {
  const rota = await achar(props);
  return <Etapas rota={rota} outras={rotasProntas.filter((r) => r !== rota).map(({ id, nome }) => ({ id, nome }))} />;
}
