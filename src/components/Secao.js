// Uma faixa de ponta a ponta com o conteúdo centralizado. Com suave, o fundo fica cinza-claro.
export default function Secao({ suave = false, children }) {
    return (
        <section className={suave ? "border-t border-marca/15 bg-fundo-suave" : ""}>
            <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-14 md:gap-14 md:px-6 md:py-24">
                {children}
            </div>
        </section>
    );
}
