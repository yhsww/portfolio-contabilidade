import { z } from "zod";

// Regras do formulário. O servidor usa isto para conferir tudo de novo,
// porque validar só no navegador não protege: qualquer um pode burlar.
export const esquemaContato = z.object({
    nome: z.string().trim().min(2, "Informe seu nome.").max(100, "Nome muito longo."),
    email: z.string().trim().email("E-mail inválido.").max(150, "E-mail muito longo."),
    telefone: z.string().trim().max(30, "Telefone muito longo.").optional().default(""),
    mensagem: z.string().trim().min(10, "A mensagem precisa ter pelo menos 10 caracteres.").max(2000, "Mensagem muito longa."),
    consentimento: z.literal(true, { error: "É preciso concordar com a Política de Privacidade." }),
});

// Troca os caracteres do HTML, para o texto do visitante não virar código no e-mail
export function escapar(texto) {
    return texto
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}
