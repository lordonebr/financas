# Finanças (app pessoal)

Aplicativo web instalável (PWA) para controle financeiro pessoal. Os dados ficam numa planilha Google do próprio usuário, acessada por um Apps Script; este repositório contém só o código do app, sem nenhum dado financeiro.

## Arquivos
- `index.html`: o aplicativo inteiro.
- `sw.js`: cache para abrir rápido e funcionar offline.
- `manifest.webmanifest` e `icon-*.png`: instalação no celular e no computador.
- `version.json`: número da versão atual (o app compara com ele para avisar sobre atualizações).

## Atualizar
Envie os arquivos novos (Add file, Upload files) e confirme (Commit). Em 1 ou 2 minutos o app avisa "Nova versão disponível".

## Atenção
Nunca envie para cá o arquivo `dados-locais.json` nem planilhas `.xlsx`: eles têm dados financeiros. O `.gitignore` ajuda a evitar isso, mas só vale para quem usa git na linha de comando.
