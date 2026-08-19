# HYPEX ACESS — Site Institucional

Site institucional premium da **Hypex Acess** — Marketing Digital, Tecnologia e Performance.
Dark futuristic + premium, construído com React, TypeScript, Vite, Tailwind CSS, Framer Motion e Lucide React.

![Hypex Acess](public/og-cover.png)

## Stack

- **React 19** + **TypeScript** (strict)
- **Vite 6**
- **Tailwind CSS v4** (design tokens em `src/index.css`)
- **Framer Motion** (animações de entrada, scroll e micro-interações — respeita `prefers-reduced-motion`)
- **Lucide React** (ícones)

## Como rodar

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # typecheck (tsc) + build de produção
npm run preview   # pré-visualizar o build
```

## Estrutura

```
src/
├── components/       # Componentes reutilizáveis (Button, Header, cards, Footer, ContactForm…)
│   └── backgrounds/  # TechGrid, GlowOrb, ParticlesField (canvas leve)
├── sections/         # Seções da página (Hero, Serviços, Processo, Projetos, Equipe, Contato…)
├── data/             # TODO o conteúdo editável (separado do código visual)
├── hooks/            # useScrolled, useBodyScrollLock
├── lib/              # utils (cn), whatsapp (links wa.me)
├── App.tsx           # Composição da página
├── main.tsx
└── index.css         # Tokens de design (cores, fontes, glows) + utilitários
```

## Onde editar o conteúdo

| O que | Arquivo |
|---|---|
| **WhatsApp**, e-mail, redes sociais, menu | `src/data/site.ts` |
| **Equipe** (nomes, cargos, fotos, descrições) | `src/data/team.ts` |
| **Serviços** (ícones, títulos, textos) | `src/data/services.ts` |
| **Projetos** (títulos, categorias, imagens) | `src/data/projects.ts` |
| **Diferenciais e processo** | `src/data/whyUs.ts` |
| **Conceitos e números demonstrativos** | `src/data/credibility.ts` |

### Exemplos rápidos

**Trocar o número do WhatsApp** (apenas dígitos, com DDI+DDD):

```ts
// src/data/site.ts
whatsapp: { number: '5511999999999', defaultMessage: 'Olá, Hypex Acess!…' },
```

**Adicionar a foto de um integrante** (placeholder elegante é exibido enquanto não houver foto):

```ts
// src/data/team.ts
{
  id: 'joao',
  name: 'João',
  role: 'Estratégia & Marketing',
  description: '…',
  photo: 'https://sua-imagem.jpg', // ← informe a URL para substituir o placeholder
},
```

**Trocar o OG image**: substitua `public/og-cover.png` (1200×630).

## SEO & Performance

- Title, meta description, Open Graph, Twitter Card, canonical e JSON-LD em `index.html`
- HTML semântico: um único `H1`, `H2` por seção, landmarks (`header`/`main`/`footer`/`nav`), alt text, skip-link
- Partículas em canvas com pausa fora da viewport / aba oculta e DPR limitado
- Animações desativadas para usuários com `prefers-reduced-motion`
- Zero bibliotecas desnecessárias; fontes com `display=swap` e preconnect

## Formulário de contato

Sem backend: ao enviar, o formulário valida os campos e abre o WhatsApp da Hypex com a
mensagem montada (número configurável em `src/data/site.ts`).