"use client"; // usa useState e usePathname, que só funcionam no navegador

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site } from "../config/site";
import BotaoTema from "./BotaoTema";

export default function Cabecalho() {
    const caminhoAtual = usePathname(); // a página em que estamos, tipo "/sobre"
    const [aberto, setAberto] = useState(false); // menu do celular aberto ou fechado

    return (
        <header className="border-b border-marca/15 bg-fundo">
            {/* centraliza o conteúdo e limita a largura. O md: vale só a partir de 768px */}
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
                <Link href="/" onClick={() => setAberto(false)}>
                    {/* duas logos: a clara some no modo escuro e a branca só aparece nele */}
                    <Image
                        src="/logo-monograma-uniforme.svg"
                        alt={site.nome}
                        width={64}
                        height={48}
                        className="h-10 w-auto md:h-12 dark:hidden"
                    />
                    <Image
                        src="/logo-monograma-uniforme-escuro.svg"
                        alt={site.nome}
                        width={64}
                        height={48}
                        className="hidden h-10 w-auto md:h-12 dark:block"
                    />
                </Link>

                {/* menu do desktop: escondido no celular */}
                <nav className="hidden items-center gap-10 md:flex">
                    {site.menu.map((item) => {
                        const ativo = caminhoAtual === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                // a borda transparente nos inativos segura o espaço, assim o menu não pula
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

                {/* à direita: botão de tema (sempre) e hambúrguer (só no celular, md:hidden) */}
                <div className="flex items-center gap-4">
                    <BotaoTema />
                    <button
                        type="button"
                        onClick={() => setAberto(!aberto)}
                        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
                        aria-expanded={aberto}
                        className="text-marca md:hidden"
                    >
                        {aberto ? <X className="size-7" /> : <Menu className="size-7" />}
                    </button>
                </div>
            </div>

            {/* menu do celular: só renderiza quando aberto; clicar num link fecha */}
            {aberto && (
                <nav className="flex flex-col border-t border-marca/15 px-4 py-2 md:hidden">
                    {site.menu.map((item) => {
                        const ativo = caminhoAtual === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setAberto(false)}
                                className={ativo ? "py-3 font-medium text-marca" : "py-3 text-texto/70"}
                            >
                                {item.texto}
                            </Link>
                        );
                    })}
                </nav>
            )}
        </header>
    );
}
