// Página de cada código QR: procura o código do endereço em links.csv e abre o destino.
(async () => {
  const codigo = normalizar(decodeURIComponent(location.pathname)
    .replace(/\/+$/, '').split('/').pop().replace(/\.html$/i, ''));
  const mostrar = (titulo, texto) => {
    document.querySelector('h1').textContent = titulo;
    document.querySelector('p').textContent = texto;
    document.querySelector('main').classList.add('parado');
  };
  try {
    const bloco = (await lerLinks()).find(b => b.codigo === codigo);
    if (bloco?.destino) location.replace(bloco.destino);
    else if (bloco) mostrar(bloco.bloco, 'A página deste bloco ainda não está disponível. / This block has no page yet.');
    else mostrar('Bloco não encontrado', 'Este código não está na lista. / This code is not on the list.');
  } catch {
    mostrar('Sem ligação', 'Não foi possível abrir a página do bloco. Verifica a internet e tenta outra vez. / Check your connection and try again.');
  }
})();
