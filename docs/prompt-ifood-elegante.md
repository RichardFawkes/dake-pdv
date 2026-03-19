# Prompt de Design — Interface Elegante Inspirada no iFood

## Visão Geral

Crie uma interface de aplicativo de delivery de comida inspirada no iFood, porém elevada a um nível premium e elegante. O objetivo é unir a praticidade e fluidez do iFood com a sofisticação visual de plataformas de alto padrão como Airbnb, Notion e Linear. O resultado deve parecer um produto de categoria mundial — não uma cópia, mas uma evolução.

---

## Personalidade Visual

**Tom:** Quente, sofisticado, apetitoso e confiante.
**Sensação:** Como folhear uma revista gastronômica de luxo que também é extremamente fácil de usar.
**Referências visuais:** iFood + Airbnb + Vercel + editorialismo culinário.

---

## Paleta de Cores

| Nome         | Hex       | Uso                                          |
|--------------|-----------|----------------------------------------------|
| Crimson Ripe | `#E8294A` | Acento principal, CTAs, badges ativos         |
| Ember Glow   | `#FF6B35` | Destaques secundários, promoções              |
| Ivory Cream  | `#FDFAF5` | Background principal (modo claro)             |
| Charcoal Ink | `#1A1A2E` | Background principal (modo escuro)            |
| Warm Sand    | `#F2EDE5` | Superfícies de cards, inputs                  |
| Muted Ash    | `#9C9C9C` | Texto secundário, labels                      |
| Deep Espresso| `#2D1B0E` | Texto principal sobre fundos claros           |
| Success Mint | `#2ECC71` | Pedido confirmado, status positivo            |

> Use Ivory Cream como base. O Crimson Ripe deve dominar os pontos focais sem poluir a interface.

---

## Tipografia

```
Display / Títulos:    Clash Display — bold, geométrico, moderno
Corpo / Interface:    Satoshi — leve, legível, contemporâneo
Dados / Preços:       DM Mono — preços, distâncias, timers
```

**Hierarquia:**
- H1 — 32px / 700 — nomes de restaurantes e pratos em destaque
- H2 — 22px / 600 — seções e categorias
- H3 — 16px / 500 — subtítulos e labels
- Body — 14px / 400 — descrições, ingredientes
- Caption — 12px / 400 / letra-spacing 0.3px — metadados, tempo, distância

---

## Layout e Composição

### Grid
- Mobile first: coluna única com ritmo vertical generoso (gap 20–28px)
- Tablet/Desktop: grid assimétrico — sidebar de navegação `240px` + área de conteúdo fluida
- Cards de restaurante: `repeat(auto-fill, minmax(280px, 1fr))`
- Cards de pratos: grid 2 colunas com imagens dominantes (60% da altura do card)

### Espaçamento
- Container máximo: `1200px` centrado
- Padding lateral: `20px` mobile / `48px` desktop
- Seções separadas por `40–64px` de espaço negativo — nunca dividores óbvios
- Border radius: `16px` cards / `12px` buttons / `8px` inputs / `50%` avatares e badges

### Proporções de Imagem
- Banner hero: `16:7` — fotografias apetitosas com overlay gradient sutil na base
- Card restaurante: `3:2` — capa com logo flutuante no canto inferior esquerdo
- Card prato: `4:3` — foto centralizada com fundo escuro se ausente

---

## Componentes Principais

### 1. Header / Topbar
- Logo à esquerda com ícone de chama estilizado
- Campo de busca central com `border-radius: 50px` e ícone interno
- Localização com dropdown elegante (ícone pin + nome da rua truncado)
- Avatar do usuário + ícone de carrinho com badge animado à direita
- Fundo `rgba(253,250,245,0.92)` com `backdrop-filter: blur(12px)` — efeito frosted glass

### 2. Hero / Banner Rotativo
- Full-width com altura `340px` (mobile) / `460px` (desktop)
- Fotografia de fundo com `object-fit: cover` e gradiente do fundo para o topo `rgba(26,26,46,0)`
- Título da campanha em Clash Display 40px branco
- CTA pill flutuante: `Explorar ofertas →`
- Indicadores de slide como segmentos finos (`2px` de altura), não bolinhas

### 3. Cards de Restaurante
- Imagem ocupa os `55%` superiores do card
- Badge `ABERTO` ou `FECHADO` posicionado sobre a imagem — cantos arredondados, semi-transparente
- Rating com estrela preenchida + número em DM Mono
- Tags de categorias como pills pequenas abaixo do nome
- Informações de entrega: ícone moto + tempo + preço em linha única, texto `Ash`
- Hover: `translateY(-4px)` + shadow suave + borda 1px Crimson Ripe

### 4. Listagem de Pratos
- Linha divisória: nome da categoria em H2 + link "ver todos" alinhado à direita
- Scroll horizontal suave em mobile, grid em desktop
- Cada card: imagem à direita, texto à esquerda (padrão iFood invertido para elevar percepção)
- Nome do prato em 15px/600, descrição em 13px/400 truncada em 2 linhas
- Preço em Crimson Ripe / DM Mono 16px
- Botão `+` circular no canto inferior direito — Crimson Ripe fundo, branco ícone

### 5. Barra de Categorias
- Scroll horizontal sem scrollbar visível
- Cada item: ícone emoji 24px + label 12px, pill ativo com background Crimson Ripe
- Estado inativo: fundo Warm Sand, texto Ash
- Transição de 200ms `ease-out` na seleção

### 6. Rodapé do App / Bottom Navigation (Mobile)
- 5 ícones: Home, Buscar, Pedidos, Favoritos, Perfil
- Indicador ativo: ponto 4px Crimson Ripe abaixo do ícone + ícone preenchido vs outline
- Fundo Ivory Cream com borda superior `0.5px` Sand

---

## Microinterações e Animações

```
Entrada de cards:       staggered fade-up (0.08s entre cada item)
Botão adicionar (+):    scale 1 → 1.12 → 1 em 180ms, spring easing
Badge do carrinho:      bounce suave ao receber novo item
Troca de categoria:     deslize horizontal com spring
Scroll do header:       compressão suave de 60px → 48px com blur aumentando
Imagem de prato:        parallax leve no hover (translateY -6px)
Loading skeleton:       shimmer da esquerda para direita em #F2EDE5 → #E8E0D5
Transição de página:    fade com slide 20px, 280ms cubic-bezier(0.4,0,0.2,1)
```

---

## Estados de Feedback

| Estado        | Cor            | Comportamento                                  |
|---------------|----------------|------------------------------------------------|
| Sucesso       | `#2ECC71`      | Check animado + toast "Adicionado ao carrinho" |
| Erro          | `#E8294A`      | Shake leve + borda vermelha + mensagem inline  |
| Loading       | Skeleton tonal | Shimmer em Warm Sand sem spinner genérico      |
| Vazio         | Ilustração     | Ícone editorial + CTA para explorar            |
| Sem conexão   | `#FF6B35`      | Banner topo com ícone wifi + retry button      |

---

## Princípios de UX

1. **Apetite Visual Primeiro** — toda decisão de layout deve fazer a comida parecer irresistível. Imagens grandes, cores quentes, nenhum elemento competindo com a fotografia.

2. **Zero Atrito** — localização detectada automaticamente, histórico de pedidos no topo, re-pedido com um toque. Reduzir passos até o checkout a no máximo 3 cliques.

3. **Informação Honesta** — tempo de entrega em destaque desde o início, preço de frete visível antes de abrir o restaurante. Nunca esconder custos.

4. **Feedback Imediato** — cada ação do usuário recebe resposta visual em menos de 100ms, mesmo que o dado real ainda carregue.

5. **Hierarquia Clara** — apenas uma ação primária por tela. O olho nunca deve hesitar sobre o que fazer.

6. **Consistência Gestual** — swipe para voltar, pull-to-refresh, long press para favoritar. Gestos nativos respeitados em 100% das interações.

---

## Estrutura de Telas

```
/home              → Feed principal com banner, categorias, restaurantes
/busca             → Campo expandido, histórico, sugestões em tempo real
/restaurante/:id   → Header com foto, rating, tabs (Cardápio / Info / Avaliações)
/produto/:id       → Modal sheet com foto hero, descrição completa, adicionais
/carrinho          → Lista de itens, cupom, resumo, botão finalizar
/checkout          → Endereço, pagamento, revisão — 3 passos
/pedido/:id        → Tracker animado do status do pedido em tempo real
/perfil            → Histórico, endereços, pagamentos, configurações
```

---

## Especificações Técnicas

- **Framework:** React Native (mobile) / Next.js (web)
- **Animações:** Reanimated 3 (mobile) / Framer Motion (web)
- **Ícones:** Phosphor Icons — estilo Regular (inativo) / Bold (ativo)
- **Imagens:** Lazy load obrigatório, blur placeholder Base64, formato AVIF/WebP
- **Acessibilidade:** WCAG AA mínimo, contraste 4.5:1 em todos os textos, touch target mínimo 44px
- **Performance:** LCP < 2.5s, skeleton imediato, otimistic UI no carrinho

---

## O que NUNCA fazer

- ❌ Fundo branco puro `#FFFFFF` — use Ivory Cream para suavidade
- ❌ Botões com bordas retas — arredondamento é parte da identidade
- ❌ Ícones genéricos do Material Design — use Phosphor ou custom
- ❌ Texto cinza sobre fundo branco sem contraste suficiente
- ❌ Animações longas (> 400ms) em elementos de UI recorrentes
- ❌ Mais de 2 cores de acento na mesma tela
- ❌ Imagens de comida pequenas — elas vendem o produto

---

*Este prompt define a linguagem visual completa. Qualquer componente não descrito aqui deve seguir os princípios de paleta, tipografia e microinteração estabelecidos acima.*
