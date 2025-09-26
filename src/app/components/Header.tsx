'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { BsPatchQuestionFill } from "react-icons/bs";

type NavLink = { label: string; href: string };
type CTA = { label: string; href: string };

export interface HeaderProps {
  title?: string;
  links?: NavLink[];
  cta?: CTA;
  sticky?: boolean;
}

export default function Header({
  title = 'Meu Site',
  links = [
    { label: 'Início', href: '/' },
    { label: 'Vagas', href: '/vagas' },
    { label: 'Sobre', href: '/sobre' },
    { label: 'Contato', href: '/contato' },
  ],
  cta = { label: 'Entrar', href: '/login' },
  sticky = true,
}: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    // Fecha o menu ao navegar
    setOpen(false);
  }, [pathname]);

  return (
    <header className="h-[8vh] w-full bg-[#02a97f]">
      <div className='w-full h-full flex items-center  justify-center'>
          <div className='flex w-[50%] justify-between items-center'>
            <Image className='pb-2' src="/Group 30.svg" width={220} height={0} alt='logo' />

            <div>

              <div className="flex text-lg font-bold items-center gap-7">
                <Link href="/ajuda" className="flex text-xl items-center gap-1 text-white">
                  <span><BsPatchQuestionFill /></span> Ajuda
                </Link>
                <Link href={cta.href} className="px-8 py-3 border border-white text-white rounded">
                  ENTRAR
                </Link>
                <Link href="/cadastro" className="px-8 py-3 shadow-xl bg-blue-500 text-white rounded">
                  CADASTRE-SE GRATUITAMENTE
                </Link>
              </div>  
            </div>
          </div>
      </div>  
    </header>
  );  
}