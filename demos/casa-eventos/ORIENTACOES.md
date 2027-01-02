# Evento Hall Page — orientações

Página modelo de casa de eventos (Eventos Hall), feita para apresentação a clientes da AXIS HUB.

## Arquivos
- `index.html` — a página completa (HTML + CSS + JS no mesmo arquivo).
- `assets/video-fundo.mp4` — vídeo de fundo em motion via código, 29s, loop, sem texto gravado.
- `assets/poster.jpg` — imagem de capa do vídeo (primeiro quadro).
- `assets/foto-noite.webp`, `assets/foto-dia.webp`, `assets/foto-aniversario.webp` — fotos das seções.

## Como abrir
Baixe a pasta inteira mantendo a estrutura (`index.html` ao lado da pasta `assets`) e abra o `index.html` no navegador. Não renomeie os arquivos de `assets`, senão vídeo e fotos somem.

## Como publicar
Suba a pasta inteira em qualquer hospedagem estática (Vercel, Netlify etc.) mantendo a estrutura. A página usa fontes do Google Fonts, então precisa de internet para a tipografia exata; sem internet ela abre com fonte substituta.

## Regras do modelo
- Nome é só **Eventos Hall** — não usar "espaço com piscina".
- Valores na página são ilustrativos; trocar pelos reais antes de apresentar como proposta fechada.
- Fundo limpo, sem texto gravado no vídeo/imagens; o texto entra uma única vez por cima, letras surgindo suavemente.
- Movimento do fundo é subpixel contínuo (sem tremida); ao re-renderizar, manter transformação suave a 30 fps.
