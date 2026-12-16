import { site } from "../config/site";

// O Next transforma este arquivo em /sitemap.xml.
// O sitemap é a lista de páginas do site que entregamos ao Google para ele rastrear tudo.
export default function sitemap() {
    // todas as páginas do menu, mais a de privacidade (que fica só no rodapé)
    const paginas = [...site.menu.map((item) => item.href), "/privacidade"];

    return paginas.map((href) => ({
        url: new URL(href, site.url).toString(), // monta o endereço completo: site.url + "/sobre"
        lastModified: new Date(), // data da última mudança; aqui usamos a data do build
    }));
}
