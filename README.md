# Links dos códigos QR dos blocos criETiva

O QR de cada bloco aponta para um endereço fixo deste site (`HTTPS://CRIETIVA.GITHUB.IO/1`, `HTTPS://CRIETIVA.GITHUB.IO/2`, ...). O site lê [`links.csv`](links.csv) e abre o destino que lá estiver.

## Mudar o destino de um bloco

1. Abre [`links.csv`](links.csv) e carrega no lápis (Edit).
2. Muda só a coluna `destino`. O link tem de ser completo, com `https://`.
3. Carrega em **Commit changes**. A mudança pode demorar alguns minutos a aparecer.

A página inicial do site mostra a tabela e assinala os links em falta ou inválidos.

## Regras

- Nunca mudes nem reutilizes um `codigo`: está impresso nos blocos.
- Não mudes o nome da organização `crietiva` nem o do repositório `crietiva.github.io`: fazem parte do endereço impresso.
- O endereço do QR é em maiúsculas, para caber em 25×25 com correção Q.
- Cada código tem um só carácter: `1` a `9` e depois `A` a `Z`, o que dá 35 blocos.
- Um bloco novo é uma linha nova com o código seguinte. Funciona logo. Corre depois `python3 gerar.py` para lhe criar a página própria.
- Se um nome tiver vírgula, fica entre aspas: `"Zener 3,3 V"`.
