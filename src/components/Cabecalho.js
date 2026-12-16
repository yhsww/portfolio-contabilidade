"use client"; // precisa disso porque usePathname só funciona no navegador

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { site } from "../config/site";

export default function Cabecalho() {
    const caminhoAtual = usePathname(); // pega a página em que estamos, tipo "/sobre"

    return (
        <header className="border-b border-marca/15 bg-white">
            {/* centraliza o conteúdo e limita a largura. O md: vale só a partir de 768px */}
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
                <Link href="/">
                    <Image
                        src="/logo-monograma-uniforme.svg"
                        alt={site.nome}
                        width={64}
                        height={48}
                        className="h-10 w-auto md:h-12"
                    />
                </Link>

                {/* no celular o menu fica escondido */}
                <nav className="hidden items-center gap-10 md:flex">
                    {site.menu.map((item) => {
                        const ativo = caminhoAtual === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                // a borda transparente nos inativos segura o espaço, assim o menu não pula quando muda de página
                                className={
                                    ativo
                                        ? "border-b border-destaque pb-1 text-marca"
                                        : "border-b border-transparent pb-1 text-texto/70 hover:text-marca"
                                }
                            >
                                {item.texto}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
