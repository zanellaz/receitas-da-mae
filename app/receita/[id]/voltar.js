'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { memoria } from '../../memoria';

export default function Voltar() {
  const router = useRouter();
  // Vindo da lista, volta no histórico para manter a posição da rolagem.
  const voltar = (e) => {
    if (!memoria.daLista) return;
    e.preventDefault();
    memoria.daLista = false;
    router.back();
  };
  return <Link href="/" className="voltar" onClick={voltar}>← Todas as receitas</Link>;
}
