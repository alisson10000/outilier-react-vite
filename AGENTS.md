# AGENTS.md

## Objetivo do projeto

Este repositório contém o site institucional da Outlier Engenharia, implementado como uma landing page em React + Vite + TypeScript. O projeto atual é totalmente frontend, sem backend, sem roteamento e sem gerenciamento de estado global.

O foco principal do código é:

- apresentar os serviços da empresa
- reforçar credibilidade e posicionamento institucional
- gerar contato comercial via seções de CTA e contato

## Stack e runtime

- `React 19`
- `TypeScript`
- `Vite 7`
- `lucide-react` para ícones
- CSS global em arquivo único

Scripts disponíveis em `package.json`:

- `npm run dev`: ambiente local com Vite
- `npm run build`: checagem TypeScript + build de produção
- `npm run preview`: pré-visualização do build
- `npm run lint`: lint do projeto

## Arquitetura atual

A aplicação é simples e linear:

1. `src/main.tsx` inicializa o React e importa os estilos globais.
2. `src/App.tsx` monta a página principal.
3. `src/components/*` contém as seções da landing page.
4. `src/styles.css` centraliza toda a estilização do site.

Não há:

- `react-router`
- chamadas de API
- contexto global
- estado compartilhado entre seções
- camada de serviços ou utilitários

## Fluxo de renderização

- `main.tsx`
  - renderiza `App`
- `App.tsx`
  - renderiza `Header`
  - renderiza `Hero`
  - renderiza `Services`
  - renderiza `About`
  - renderiza `CTA`
  - renderiza `Footer`

## Estrutura de pastas

```text
.
├─ src/
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ styles.css
│  └─ components/
│     ├─ About.tsx
│     ├─ CTA.tsx
│     ├─ Footer.tsx
│     ├─ Header.tsx
│     ├─ Hero.tsx
│     ├─ Logo.tsx
│     └─ Services.tsx
├─ index.html
├─ package.json
├─ tsconfig.json
├─ tsconfig.app.json
├─ tsconfig.node.json
└─ vite.config.ts
```

## Responsabilidade de cada arquivo principal

### `src/main.tsx`

- ponto de entrada da aplicação
- injeta `App` no elemento `#root`
- carrega `src/styles.css`

### `src/App.tsx`

- compõe a página inteira
- mantém a ordem das seções
- hoje não possui estado nem lógica de negócio

### `src/components/Header.tsx`

- topo institucional
- barra de contato
- navegação principal por âncoras
- CTA principal do cabeçalho

### `src/components/Hero.tsx`

- dobra principal da página
- headline, texto de apoio e CTAs
- usa imagem de fundo aplicada por CSS

### `src/components/Services.tsx`

- seção de serviços
- usa array local com conteúdo dos cards
- aplica imagem por `backgroundImage` inline

### `src/components/About.tsx`

- seção institucional
- foto, texto de posicionamento e grade de diferenciais

### `src/components/CTA.tsx`

- chamada final para conversão
- reforça o contato comercial

### `src/components/Footer.tsx`

- links rápidos
- resumo da empresa
- dados de contato

### `src/components/Logo.tsx`

- logo implementado em SVG inline
- aceita prop `light` para variação visual

### `src/styles.css`

- concentra layout, tipografia, cores, responsividade e estados visuais
- atualmente é a única fonte de estilos do projeto

## Convenções atuais do projeto

As convenções abaixo já aparecem no código e devem ser preservadas, salvo refatoração planejada:

- componentes funcionais simples
- um componente por arquivo
- export padrão por arquivo de componente
- conteúdo estático diretamente no componente quando a complexidade é baixa
- nomes de classes em estilo BEM simplificado, como `hero__image`, `service-card__body`
- navegação interna por âncoras (`#inicio`, `#sobre`, `#servicos`, `#contato`)
- ícones vindos de `lucide-react`

## Manual de manutenção

### 1. Como adicionar uma nova seção

- criar um novo componente em `src/components`
- importar e posicionar a seção em `src/App.tsx`
- adicionar estilos em `src/styles.css`
- se houver navegação por âncora, garantir `id` único na seção
- atualizar `Header.tsx` e `Footer.tsx` se a seção precisar entrar no menu

### 2. Como alterar conteúdo institucional

- textos principais: editar diretamente os componentes da seção correspondente
- contatos e dados da empresa: revisar `Header.tsx`, `CTA.tsx` e `Footer.tsx`
- links de navegação: manter coerência entre `href="#secao"` e o `id` real da seção

### 3. Como lidar com imagens

- hoje as imagens vêm majoritariamente de URLs externas do Unsplash
- o logo não vem de arquivo, e sim de SVG inline em `Logo.tsx`
- para produção, preferir imagens locais versionadas no projeto
- quando migrar para imagens locais, criar uma pasta clara como `src/assets` ou `public/images`
- evitar depender de URLs externas para elementos críticos da interface

### 4. Como lidar com estilos

- manter `src/styles.css` como fonte única de verdade enquanto o projeto continuar pequeno
- reutilizar variáveis CSS existentes em `:root`
- seguir o padrão de nomes já usado nas classes
- antes de criar novas cores, verificar se uma variável existente já cobre o uso
- preservar os breakpoints atuais, a menos que haja uma revisão de layout

### 5. Como lidar com responsividade

- sempre validar desktop, tablet e mobile
- qualquer nova seção deve ter comportamento definido para telas menores
- se um componente novo depender de grid, prever fallback para uma coluna em mobile

### 6. Como lidar com acessibilidade

- imagens com `alt` descritivo quando forem conteúdo real
- elementos decorativos podem usar `aria-hidden="true"`
- botões e links devem ter propósito claro
- manter contraste coerente entre texto e fundo

### 7. Como lidar com navegação

- evitar links para seções que ainda não existem
- no estado atual, existem links para `#portfolio` e `#blog`, mas essas seções ainda não estão implementadas
- se esses links continuarem no layout, idealmente criar as seções ou removê-los para evitar navegação quebrada

### 8. Como lidar com codificação de texto

- o projeto apresenta sinais de texto com encoding incorreto em alguns arquivos, como caracteres acentuados exibidos de forma quebrada
- preservar arquivos em `UTF-8`
- ao editar textos em português, revisar acentuação antes de concluir a alteração

## Regras para futuras mudanças

- manter a arquitetura simples enquanto o site continuar institucional
- não introduzir abstrações desnecessárias para conteúdo estático
- só extrair constantes, tipos ou utilitários quando houver ganho real de manutenção
- evitar espalhar estilos em muitos arquivos sem necessidade
- evitar dependências novas para resolver problemas simples de layout
- manter consistência visual entre as seções existentes e as novas

## Quando refatorar a arquitetura

Considere evoluir a estrutura apenas se o projeto crescer de forma real, por exemplo:

- múltiplas páginas
- conteúdo vindo de CMS ou API
- formulários com validação real
- temas ou design system
- internacionalização
- mais de um desenvolvedor alterando layout com frequência

Se isso acontecer, a direção recomendada é:

- separar estilos por domínio ou componente
- criar pasta de `assets`
- criar pasta de `data` para conteúdo estático
- criar pasta de `types` se surgirem contratos compartilhados
- avaliar roteamento somente quando houver múltiplas páginas reais

## Checklist antes de encerrar qualquer mudança

- rodar `npm run build`
- rodar `npm run lint`
- revisar responsividade básica
- verificar se todos os links por âncora apontam para seções existentes
- revisar acentuação e encoding dos textos
- verificar se nenhuma imagem crítica depende de URL externa sem necessidade

## Resumo operacional

Se for editar este projeto no futuro, siga esta ordem:

1. entender em qual seção da landing page a mudança acontece
2. editar o componente responsável
3. ajustar `src/styles.css`
4. validar navegação, responsividade e conteúdo
5. rodar build e lint antes de finalizar
