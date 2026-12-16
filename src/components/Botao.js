import Link from "next/link";

// cada variante guarda as classes inteiras, porque o Tailwind só reconhece nomes completos
const estilos = {
    primario: "bg-marca text-white hover:bg-marca-escura",
    secundario: "border border-marca/20 text-texto hover:bg-fundo-suave",
};

// no celular o botão ocupa a largura toda; no desktop, só o tamanho do texto
export default function Botao({ href, variante = "primario", children }) {
    return (
        <Link
            href={href}
            className={`inline-flex h-11 w-full items-center justify-center rounded-sm px-5 text-sm font-medium transition-colors md:w-auto ${estilos[variante]}`}
        >
            {children}
        </Link>
    );
}
