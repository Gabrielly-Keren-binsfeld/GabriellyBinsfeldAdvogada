// Gera artigos-index.json com a lista de artigos e avaliações.
// Roda na Netlify a cada publicação (ver netlify.toml).
const fs = require('fs');
const pastas = ['content/artigos', '_artigos', 'artigos'];
const lista = [];
for (const pasta of pastas) {
  if (!fs.existsSync(pasta)) continue;
  for (const nome of fs.readdirSync(pasta)) {
    if (nome.toLowerCase().endsWith('.md')) lista.push(pasta + '/' + nome);
  }
}
fs.writeFileSync('artigos-index.json', JSON.stringify(lista, null, 2));
console.log('artigos-index.json: ' + lista.length + ' arquivos');
