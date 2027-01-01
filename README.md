# axis hub — v0.01

Plataforma multi-loja para gestão de catálogos, cardápios e painéis de administração personalizados por lojista.

- **Nome oficial da marca:** `axis hub` (sempre em minúsculas, monocromático)
- **Versão atual:** `v0.01` (`01/01/2027`)
- **Backend Supabase:** `catalogo-multi-loja` (`https://zrqdkihfpdvfabihxgar.supabase.co`, região São Paulo `sa-east-1`)
- **Conta MasterADM atual (testes):** `henriraufa@gmail.com`

## Estrutura de painéis (v0.01)

> **Regra visual:** o fundo estrelado existe apenas na **home** e no **login** (`axis hub`). Nos painéis de administração, o fundo é sólido na identidade visual da própria loja.

| Perfil | Loja | Modelo aprovado | Identidade | Status no banco |
| --- | --- | --- | --- | --- |
| `master_adm` | Visão geral | Master Hub | `axis hub` monocromático | Ativo (`public.master_admins`) |
| `adm1` | Laércio Moda Atacado | Modelo 2 (prévia do app) | Preto sólido + dourado + branco | Real (`laercio`, 26 itens) |
| `adm2` | Calango's Pizza | Modelo 3 (grade do cardápio) | `#0A0A0A` / `#EBA305` / `#D90416` | Real (`calangos`) |
| `adm3` | Amor in Sushi | Modelo 3 (grade do cardápio) | Preto sólido / `#DD5324` / branco | Real (`amorinsushi`) |
| `adm4` | Like Burg | Modelo 1 (dashboard) | `#160A24` / `#FF7A1A` / `#FFF6E8` | Opcional (SQL comentado) |

## Configuração do Supabase (modo teste com MasterADM)

1. No **SQL Editor** do projeto `catalogo-multi-loja`, confirme que `schema.sql`, `seed.sql` e `hierarquia-rbac.sql` já foram executados.
2. Rode a conferência:

```sql
select
  s.slug,
  s.name,
  s.active,
  count(distinct p.id) as total_produtos
from public.stores s
left join public.products p on p.store_id = s.id
group by s.slug, s.name, s.active
order by s.name;
```

3. No front-end (`codigo-fonte/index.html`), inclua junto de `supabase-config.js` e `catalog-adapter.js`:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="supabase-config.js"></script>
<script src="catalog-adapter.js"></script>
```

4. No `supabase-config.js`, use **apenas** a chave pública `Publishable key` (`sb_publishable_OoI1hXOd7mk8NpPszwKHIQ_oJbIiwdr`) — **nunca** a `service_role`.
5. Faça login usando a conta **MasterADM** (`henriraufa@gmail.com`) via `window.AXIS_HUB_AUTH.signInAndRoute(email, password)`. Não é necessário criar usuários de lojistas durante a fase de testes.

## Como rodar local

```bash
cd codigo-fonte
python3 -m http.server 8000
# Acesse http://localhost:8000
```

## Deploy na Vercel

1. Suba a pasta `codigo-fonte/` (com `index.html`, `supabase-config.js` e `catalog-adapter.js`) para o repositório no GitHub (`RafaelHenrique671`).
2. Conecte o repositório na Vercel como projeto estático (não exige variáveis de ambiente enquanto usar `supabase-config.js` com a chave pública protegida por RLS).
3. Antes de liberar para clientes reais: criar os usuários individuais em **Authentication → Users**, vincular cada `owner` em `public.store_admins` e remover/desativar os logins demo (`admin`, `adm1`–`adm4`).
