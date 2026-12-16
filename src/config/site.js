import { Calculator, Building2, FileText, Users, TrendingUp, ShieldCheck } from "lucide-react";

export const site = {

    nome: "Escritório de Contabilidade",
    slogan: "Contabilidade e confiança em um só lugar.",
    descricao: "Cuidamos das suas finanças para você focar no que realmente importa.",

    // Endereço do site na internet. Em desenvolvimento fica localhost.
    // Quando publicar, crie a variável NEXT_PUBLIC_SITE_URL (ex.: https://meusite.com.br)
    // para o sitemap, o canonical e a imagem de prévia apontarem para o lugar certo.
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

    contato: {
        email: "escritorio@gmail.com",
        telefone: "(85) 99999-9999",
        whatsapp: "5585999999999",
        endereco: "Rua das Flores, 123 - Fortaleza - CE",
    },

    menu : [
        { texto: "Início", href: "/"},
        { texto: "Sobre", href: "/sobre"},
        { texto: "Serviços", href: "/servicos"},
        { texto: "Contato", href: "/contato"},
    ],

     servicos: [
        { icone: Calculator, titulo: "Contabilidade empresarial", texto: "Escrituração, balanços e relatórios para decidir com segurança." },
        { icone: Building2, titulo: "Abertura de empresa", texto: "Registro, CNPJ e licenças, do primeiro passo à empresa funcionando." },
        { icone: FileText, titulo: "Impostos e obrigações", texto: "Apuração e entrega no prazo, para você ficar em dia com o fisco." },
        { icone: Users, titulo: "Departamento pessoal", texto: "Folha de pagamento, admissões e obrigações trabalhistas sem dor de cabeça." },
        { icone: TrendingUp, titulo: "Planejamento tributário", texto: "Análise do melhor enquadramento para pagar o imposto justo." },
        { icone: ShieldCheck, titulo: "Regularização e consultoria", texto: "Ajuda para colocar a empresa em dia e orientação em cada decisão." },
    ],
};