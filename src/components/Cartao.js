// renomeio icone para Icone porque, no JSX, componente precisa começar com maiúscula
export default function Cartao({ icone: Icone, titulo, children }) {
    return (
        <div className="flex flex-col items-start gap-5 rounded-sm border border-marca/15 bg-cartao px-8 py-10">
            <Icone className="size-7 text-destaque" />
            <h3 className="text-xl font-medium text-marca">{titulo}</h3>
            <p className="text-texto/70">{children}</p>
        </div>
    );
}
