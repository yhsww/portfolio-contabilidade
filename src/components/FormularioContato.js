"use client"; // usa o evento de envio do formulário
// Ainda não tem backend: ao enviar, abre o WhatsApp com a mensagem já escrita.
import { site } from "../config/site";

// as classes dos campos são iguais, então guardo numa variável
const campo = "h-11 w-full rounded-sm border border-marca/20 bg-white px-3 outline-none focus:border-marca";

export default function FormularioContato() {
    function enviar(e) {
        e.preventDefault(); // impede a página de recarregar
        const d = new FormData(e.currentTarget); // pega o valor de cada campo pelo name dele
        const texto =
            `Olá! Meu nome é ${d.get("nome")}.\n` +
            `E-mail: ${d.get("email")}\nTelefone: ${d.get("telefone")}\n\n${d.get("mensagem")}`;
        window.open(`https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    }

    return (
        <form onSubmit={enviar} className="flex flex-1 flex-col gap-6 rounded-sm border border-marca/15 bg-white p-6 md:p-10">
            <h2 className="text-xl font-medium text-marca">Envie uma mensagem</h2>

            {/* o label envolve o campo, então clicar no texto já foca nele; o required impede enviar vazio */}
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">Nome
                <input name="nome" required className={campo} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">E-mail
                <input name="email" type="email" required className={campo} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">Telefone
                <input name="telefone" type="tel" className={campo} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-texto/70">Mensagem
                <textarea name="mensagem" required className={`${campo} h-32 py-2`} />
            </label>

            <button type="submit" className="h-11 rounded-sm bg-marca px-5 text-sm font-medium text-white transition-colors hover:bg-marca-escura">
                Enviar mensagem
            </button>
        </form>
    );
}
