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

fs.writeFileSync(indexPath, template.replace(placeholder, `<div id="root">${appHtml}</div>`));
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerender: home pré-renderizada (${(appHtml.length / 1024).toFixed(1)} KB de HTML)`);
