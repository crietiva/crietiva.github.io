"""Cria a página de cada código (1.html, 2.html, ...) e a 404.html a partir de links.csv.

Só é preciso correr para acrescentar blocos, nunca para mudar um destino.
    python3 gerar.py
"""
import csv, pathlib

pasta = pathlib.Path(__file__).parent
pagina = '''<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Bloco criETiva</title>
<link rel="stylesheet" href="/estilo.css">
</head>
<body>
<main class="ir">
  <h1>A abrir a página do bloco…</h1>
  <p>Opening the block page…</p>
  <a href="/">Ver todos os blocos / See all blocks</a>
  <noscript><a href="/links.csv" style="display:inline">Lista de links / List of links</a></noscript>
</main>
<script src="/links.js"></script>
<script src="/ir.js"></script>
</body>
</html>
'''
with open(pasta / 'links.csv', encoding='utf-8-sig', newline='') as f:
    codigos = [linha['codigo'] for linha in csv.DictReader(f)]
assert len(set(codigos)) == len(codigos), 'há códigos repetidos em links.csv'
for nome in [*codigos, '404']:
    (pasta / f'{nome}.html').write_text(pagina, encoding='utf-8')
print(len(codigos), 'páginas de bloco e a 404.html')
