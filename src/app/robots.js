import { site } from "../config/site";

// O Next transforma este arquivo em /robots.txt.
// É a primeira coisa que o robô do Google lê: diz o que ele pode visitar.
export default function robots() {
    return {
        rules: { userAgent: "*", allow: "/" }, // qualquer robô (*) pode visitar o site todo
        sitemap: new URL("/sitemap.xml", site.url).toString(), // avisa onde está a lista de páginas
    };
}
