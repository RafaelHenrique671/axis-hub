# AXIS HUB — Orientações para clone exato

Guia para reproduzir fielmente o app web + tela de login da axis hub.
A referência visual aprovada está em `identidade/axis-mobile-home-proporcao-real.webp`
(home) e `identidade/axis-mobile-login-final.webp` (login).
O app pronto e funcional está em `index.html` (arquivo único, abre no navegador).
O código-fonte editável está em `app-web/`.

## 1. Marca

- Nome: **axis hub**, sempre em minúsculas.
- Conceito: o A é o eixo; as lojas são os satélites em órbita dele.
- Cores: preto `#000000`, grafite `#1A1A1A`, cinza neutro `#8E8E93`,
  branco `#FFFFFF`, off-white `#F5F5F7`. Sem gradiente e sem cor na logo;
  cor só aparece como luz de fundo discreta (halo azulado, nebulosa).
- Tipografia: Inter (ou SF Pro em ambiente Apple). Títulos bold,
  corpo regular, marca em minúsculas com espaçamento generoso.

## 2. Geometria exata do A (medida pixel a pixel na referência)

Este é o ponto mais importante: o A NÃO é um "A" de fonte comum.

- Topo **plano e estreito, cortado na horizontal** (largura do topo ≈ 13–14%
  da altura do A). Nunca pontudo, nunca largo.
- Largura total praticamente **igual à altura**.
- Pernas **paralelas** (bordas interna e externa com a mesma inclinação,
  dx/dy ≈ 0,44), espessura ≈ 17% da altura.
- Vazio triangular interno **alto**: o ápice abre a ≈ 25–30% da altura.
- **Pé esquerdo com corte diagonal**, terminando mais alto que o direito.
  Pé direito cortado na horizontal.
- **Sem barra transversal. Sem linha vertical de eixo.**
- Branco sólido e luminoso, com glow suave ao redor (sem borrar as bordas).

## 3. Órbita e anel

- Elipse fina inclinada a ≈ **−32°**, abraçando o A e cruzando o vazio interno.
- Profundidade correta (respeitando o background): a órbita passa **atrás da
  perna direita na parte superior** e **na frente na parte inferior**.
- Arco da frente um pouco mais grosso e luminoso que o de trás.
- Satélite = **anel vazado com núcleo brilhante** (não é ponto sólido),
  circulando continuamente pela órbita, volta completa em ≈ 6,6 s,
  ritmo constante, ficando oculto atrás do A quando passa por trás.
  O fundo aparece dentro do anel.

## 4. Animação da logo (metamorfose)

Sequência orgânica, uma forma só evoluindo, sem sobreposição de camadas,
duração total ≈ 5 s, terminando exatamente na logo da seção 2–3:

1. Ponto luminoso com uma linha.
2. Linha esticando.
3. Espiral em laço (a linha enrola até fechar).
4. Círculos concêntricos.
5. Esfera com meridianos nascendo de dentro.
6. Hipersfera com círculo interno.
7. O A sólido nasce dentro da esfera.
8. Órbita inclinada se forma e o anel começa a circular (e não para mais).

Estilo aprovado: espiral + pulso (a forma "respira" de leve durante a evolução).
Transição suave, qualidade alta, nada pixelado. Respeitar
`prefers-reduced-motion` mostrando a logo final parada.
Vídeos/GIFs de referência de cada fase em `animacoes/`.

## 5. Fundo estrelado

- Céu escuro em canvas único, atrás de tudo (home e login).
- **3 camadas de profundidade**: poeira distante (pequena, fraca, quase
  parada), camada do meio e camada perto (maior, mais brilhante, deriva
  lenta um pouco maior). Deriva cinematográfica, muito lenta.
- **Twinkle com fase própria** por estrela (cada uma pisca no seu ritmo).
- ≈ 13 estrelas "hero" maiores, com halo e cruz de luz fina.
- **Nebulosa difusa** azul/violeta em alpha baixíssimo (0,03–0,05),
  bordas totalmente difusas, pulsando devagar.
- Faixa sutil de Via Láctea na diagonal da órbita.
- **Estrela cadente rara**, a cada ≈ 12–20 s, risco fino e elegante.
- Vinheta nas bordas concentrando o olhar no A.
- Legibilidade primeiro: atrás de textos e cards o céu fica mais quieto.
- Performance leve no celular (≈ 30 fps no céu), sem travar a logo.

## 6. Home (página da frente)

Diagramação da referência aprovada, mobile primeiro, proporção de celular real:

1. Topo: logo pequena (A com órbita) + "axis hub" à esquerda;
   botão "Entrar" em pílula com borda à direita.
2. Centro: animação da logo (estado final ≈ 1/3 da largura útil da tela,
   com respiro, sem cortar órbita/anel e sem empurrar o layout).
3. Headline em duas linhas: **"Entre em / órbita."**
4. Botão branco em pílula: **"Começar agora →"** (leva ao login).
5. Três cards verticais lado a lado com foto e nome no canto inferior
   esquerdo: **Moda**, **Pizza**, **Sushi** (lojas: Laércio Moda Atacado,
   Calango's Pizza, Amor in Sushi; quarta loja: Like Burg).
6. Barra inferior flutuante: Início, Explorar, Pedidos, Perfil.

## 7. Tela de login

Mesma identidade, fundo estrelado e animação da logo (dimensionamento
proporcional, sem empurrar o formulário):

- Logo animada + "axis hub" + "Entre em órbita."
- "Acesse sua conta para continuar."
- Campos e-mail e senha (com olho mostrar/ocultar senha).
- Botão branco "Entrar", "esqueci minha senha" e "criar conta".
- Backend previsto: Supabase Auth, projeto `catalogo-multi-loja`
  (`https://zrqdkihfpdvfabihxgar.supabase.co`). Falta a Publishable key
  pública para autenticar de verdade — sem ela, mostrar aviso honesto
  de que o acesso abre em breve, nunca fingir login.

## 8. Responsivo e qualidade

- Detectar dispositivo e tamanho de tela (mobile/tablet/desktop, orientação)
  e adaptar a muitas dimensões. Testar em 360, 390 e 430 px e desktop.
- Nenhum controle cortado, sobreposto ou inalcançável; alvos de toque ≥ 44 px.
- Auditoria visual com prints reais antes de entregar qualquer versão.
- Fatos reais sempre: preços, horários e telefones verificados;
  nada de claim inventado.

## 9. Conteúdo desta pasta

- `index.html` — app completo (home + login) em arquivo único.
- `app-web/` — código-fonte (`index.html`, `login.html`, `axis-anim.js`).
- `animacoes/` — GIFs e vídeos de todas as animações da logo.
- `identidade/` — logo oficial, logo com anel, quadro de identidade,
  manual da marca e telas de referência aprovadas.
- `conceitos/` — explorações de logo, ícones, sites e telas do processo.
- `README.md` — visão geral do projeto.
- Repositório: https://github.com/RafaelHenrique671/axis-hub
