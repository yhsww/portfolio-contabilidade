import Botao from "../../components/Botao";
import Cartao from "../../components/Cartao";
import Secao from "../../components/Secao";
import { site } from "../../config/site";

// SEO desta página: title vira "Serviços | nome do site" e description é o resumo no Google
export const metadata = {
    title: "Serviços",
    description: "Contabilidade empresarial, abertura de empresa, impostos, departamento pessoal, planejamento tributário e consultoria.",
};

// Rota "/servicos"
export default function Servicos() {
    return (
        <>
            <Secao>
                <h1 className="text-3xl font-medium text-marca md:text-5xl">Serviços</h1>
                {/* max-w-2xl evita linhas muito longas, que cansam de ler */}
                <p className="max-w-2xl text-texto/70">
                    Soluções contábeis completas para a sua empresa crescer com segurança,
                    do primeiro registro à gestão do dia a dia.
                </p>
            </Secao>
            <Secao suave>
                {/* aqui entram todos os serviços; para incluir um novo, é só editar a lista no site.js */}
                <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
                    {site.servicos.map((s) => (
                        <Cartao key={s.titulo} icone={s.icone} titulo={s.titulo}>{s.texto}</Cartao>
                    ))}
                </div>
            </Secao>
            <section>
                <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6 md:py-16">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-2xl font-medium text-marca md:text-3xl">Não encontrou o que procura?</h2>
                        <p className="text-texto/70">Conte a sua necessidade e montamos uma solução sob medida.</p>
                    </div>
                    <Botao href="/contato">Fale conosco</Botao>
                </div>
            </section>
        </>
    );
}
