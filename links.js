const PASTA = document.currentScript.src;

// Lê links.csv. Aceita vírgula ou ponto e vírgula (o Excel em português grava com ponto e vírgula).
function lerCSV(texto) {
  texto = texto.replace(/^\uFEFF/, '');
  const cabecalho = texto.split(/\r?\n/, 1)[0];
  const sep = cabecalho.includes(';') ? ';' : ',';
  const linhas = [];
  let linha = [], campo = '', aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c !== '"') campo += c;
      else if (texto[i + 1] === '"') { campo += '"'; i++; }
      else aspas = false;
    } else if (c === '"') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else if (c !== '\r') campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas.slice(1)
    .map(l => l.map(v => v.trim()))
    .filter(l => l[0])
    .map(([codigo, bloco = '', kit = '', destino = '']) =>
      ({ codigo: normalizar(codigo), bloco, kit, destino: linkValido(destino), escrito: destino }));
}

// /a e /A são o mesmo bloco.
function normalizar(codigo) {
  return codigo.toUpperCase();
}

// Só aceita endereços http(s) completos.
function linkValido(texto) {
  try {
    const url = new URL(texto);
    return /^https?:$/.test(url.protocol) ? url.href : null;
  } catch { return null; }
}

// "no-cache" obriga o browser a perguntar se a tabela mudou.
async function lerLinks() {
  const r = await fetch(new URL('links.csv', PASTA), { cache: 'no-cache' });
  if (!r.ok) throw new Error('links.csv: ' + r.status);
  return lerCSV(await r.text());
}
