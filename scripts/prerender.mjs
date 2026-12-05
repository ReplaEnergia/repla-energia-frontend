// Pré-renderiza a home no dist/index.html depois do build.
// Assim o conteúdo do topo aparece direto no HTML, sem esperar o JavaScript
// (melhora FCP/LCP), e agentes/buscadores leem a página já montada.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const indexPath = path.join(root, "dist", "index.html");
const serverEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(indexPath, "utf8");
const appHtml = await render("/");

const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} não encontrado em dist/index.html`);
}

const prerendered = template.replace(placeholder, `<div id="root">${appHtml}</div>`);

// CSS crítico: o que a primeira tela usa vai inline no <head> e o arquivo de CSS
// completo passa a carregar sem bloquear a renderização (tira ~600 ms da LCP no celular)
const { default: Beasties } = await import("beasties");
const beasties = new Beasties({
  path: path.join(root, "dist"),
  publicPath: "/",
  preload: "media", // <link media="print" onload="this.media='all'">, com <noscript> de reserva
  pruneSource: false, // o arquivo completo continua íntegro para as outras rotas
  reduceInlineStyles: false,
  logLevel: "warn",
});
const withCriticalCss = await beasties.process(prerendered);

fs.writeFileSync(indexPath, withCriticalCss);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerender: home pré-renderizada (${(appHtml.length / 1024).toFixed(1)} KB de HTML)`);
