"use client"; // precisa do clique no navegador

import { Moon, Sun } from "lucide-react";

export default function BotaoTema() {
    function alternar() {
        // liga ou desliga a classe "dark" no <html> e guarda a escolha no navegador
        const escuro = document.documentElement.classList.toggle("dark");
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
    }

    return (
        <button
            type="button"
            onClick={alternar}
            aria-label="Alternar tema claro/escuro"
            className="text-marca"
        >
            {/* sem useState: o CSS mostra o ícone certo (sol no escuro, lua no claro) */}
            <Moon className="size-6 dark:hidden" />
            <Sun className="hidden size-6 dark:block" />
        </button>
    );
}
