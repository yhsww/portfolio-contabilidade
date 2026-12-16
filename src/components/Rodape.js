import Image from "next/image";
import Link from "next/link";
import { site } from "../config/site";

export default function Rodape() {
    return (
        <footer className="mt-16 border-t border-destaque bg-marca-escura text-white">
            {/* no celular as colunas ficam empilhadas; no desktop, lado a lado e com a mesma largura (flex-1) */}
            <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:px-6">
                <div className="flex flex-1 flex-col gap-5">
                    <Image
                        src="/logo-horizontal-uniforme-escuro.svg"
                        alt={site.nome}
                        width={200}
                        height={48}
                        className="h-12 w-auto self-start"
                    />
                    {/* o navegador deixa o <address> em itálico, então tiro com not-italic */}
                    <address className="space-y-2 text-white/70 not-italic">
                        <p>{site.contato.endereco}</p>
                    </address>
                </div>

                <div className="flex flex-1 flex-col gap-2 pt-2 text-white/85">
                    <p>{site.contato.telefone}</p>
                    <p>{site.contato.email}</p>
                </div>

                <nav className="flex flex-1 flex-col pt-2 md:items-end">
                    <Link href="/privacidade" className="text-white/85 hover:text-white">
                        Política de Privacidade
                    </Link>
                </nav>
            </div>

            <p className="border-t border-white/15 px-4 py-5 text-center text-sm text-white/60">
                &copy; {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
            </p>
        </footer>
    );
}
