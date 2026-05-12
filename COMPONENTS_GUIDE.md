# 📖 Guia de Componentes & Padrões - Revista Tempo

## Estrutura de Componentes

### Core Components

#### 1. **ArticleCard** (`src/app/components/ArticleCard.tsx`)

```tsx
<ArticleCard 
  slug="economia-mocambique-2026"
  title="Moçambique Registra Crescimento Económico"
  excerpt="Economia moçambicana surpreende analistas..."
  category="Economia"
  author="Marta Nhachungue"
  date="5 Mai 2026"
  imageUrl="https://..."
  featured={false}  // opcional
/>
```

**Props:**
- `slug`: string - Identificador da URL
- `title`: string - Título do artigo
- `excerpt`: string - Resumo/lead
- `category`: string - Categoria do artigo
- `author`: string - Nome do jornalista
- `date`: string - Data de publicação
- `imageUrl`: string - URL da imagem destacada
- `featured?`: boolean - Render com overlay e gradient

**Variações:**
- Normal: Card padrão com imagem 4/3
- Featured: Overlay gradient com texto branco

**Ícones Utilizados:**
- `User` (4w x 3h) - Autor
- `Calendar` (4w x 3h) - Data

---

#### 2. **EditionCard** (`src/app/components/EditionCard.tsx`)

```tsx
<EditionCard
  id="1992-11"
  coverUrl="https://..."
  issueNumber={891}
  date="Novembro 1992"
  title="Caminhos da Paz"
  description="Edição histórica sobre os acordos de paz..."
/>
```

**Props:**
- `id`: string - ID da edição
- `coverUrl`: string - URL da capa
- `issueNumber`: number - Número da edição
- `date`: string - Data/período
- `title`: string - Título da edição
- `description?`: string - Descrição breve

**Ícones Utilizados:**
- `Hash` (3w x 3h) - Número de edição
- `Calendar` (3w x 3h) - Data

---

#### 3. **CategoryLabel** (`src/app/components/CategoryLabel.tsx`)

```tsx
<CategoryLabel 
  category="Economia" 
  variant="primary"  // ou "default", "accent"
  size="default"     // ou "small"
/>
```

**Props:**
- `category`: string - Nome da categoria
- `variant?`: "default" | "primary" | "accent" - Cor
- `size?`: "small" | "default" - Tamanho

**Tamanhos:**
- `small`: px-2, py-0.5, text-[0.65rem]
- `default`: px-3, py-1, text-xs

---

## Padrões de Design

### 1. **Section Headers**

```tsx
// Padrão A: Com decoração linear
<div className="mb-14">
  <div className="flex items-center gap-4 mb-6">
    <div className="h-1 w-8 bg-primary/60" />
    <h2 className="text-2xl tracking-tight">Seção Title</h2>
  </div>
  <p className="text-muted-foreground max-w-xl">
    Descrição da seção
  </p>
</div>

// Padrão B: Simples com underline
<div className="mb-12 border-b border-border/50 pb-6">
  <h2 className="text-2xl tracking-tight mb-2">Seção Title</h2>
  <p className="text-sm text-muted-foreground">Descrição</p>
</div>

// Padrão C: Com linha horizontal
<div className="mb-14">
  <div className="flex items-center gap-4 mb-6">
    <h2 className="text-2xl tracking-tight">Seção Title</h2>
    <div className="flex-1 h-px bg-border/30" />
  </div>
</div>
```

---

### 2. **Card Hover Effects**

```tsx
// Padrão: Hover suave com sombra e scale
<Link to={path} className="group block">
  <div className="aspect-[4/3] overflow-hidden bg-card rounded">
    <ImageWithFallback
      src={imageUrl}
      alt={title}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
  </div>
  <h3 className="mt-3 group-hover:text-primary transition-colors duration-300">
    {title}
  </h3>
</Link>
```

**Propriedades chave:**
- `duration-700` para imagens (zoom elegante)
- `duration-300` para texto (transição suave)
- `scale-110` em vez de `scale-105` (mais dramático)
- `group-hover:` para aplicar ao todo link

---

### 3. **Metadata Sections**

```tsx
// Padrão: Com ícones e separadores
<div className="flex items-center gap-4 text-sm pt-4 border-t border-border/30">
  <div className="flex items-center gap-2">
    <User className="h-4 w-4" />
    <span className="text-foreground">{author}</span>
  </div>
  <div className="flex items-center gap-2">
    <Calendar className="h-4 w-4" />
    <time>{date}</time>
  </div>
</div>
```

---

### 4. **Button Styles**

```tsx
// Primary Action
<button className="flex items-center gap-3 bg-primary px-8 py-3 text-primary-foreground hover:bg-primary/90 transition-all duration-300 rounded font-medium group">
  <BookOpen className="h-5 w-5" />
  Ler Online
  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
</button>

// Secondary Action
<button className="flex items-center gap-3 border-2 border-border px-8 py-3 hover:bg-muted transition-all duration-300 rounded font-medium group">
  <Download className="h-5 w-5" />
  Descarregar PDF
</button>

// Minimal Action
<button className="p-2 hover:bg-secondary rounded transition-colors duration-300">
  <Share2 className="h-4 w-4" />
</button>
```

---

### 5. **Filter/Tab Patterns**

```tsx
// Decade Filters (Sticky Bar)
<div className="flex flex-wrap gap-2">
  <button
    onClick={() => setSelected("todas")}
    className={`px-4 py-2 text-sm font-medium rounded transition-all duration-300 ${
      selected === "todas"
        ? "bg-primary text-primary-foreground shadow-sm"
        : "bg-background border border-border/30 hover:border-border hover:bg-muted"
    }`}
  >
    Todas as Décadas
  </button>
  {decades.map(decade => (...))}
</div>
```

---

### 6. **Grid Systems**

```tsx
// 2-Column Grid (Mobile)
<div className="grid grid-cols-2 gap-6">

// 3-Column Grid (Tablet)
<div className="grid grid-cols-2 gap-6 md:grid-cols-3">

// 4-Column Grid (Desktop)
<div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">

// 5-Column Grid (Large Desktop)
<div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

// Flexible with 2/3 Split
<div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
  <div className="lg:col-span-2">Conteúdo Principal</div>
  <div className="lg:col-span-1">Sidebar</div>
</div>
```

---

### 7. **Text Patterns**

```tsx
// Title Editorial
<h1 className="text-5xl sm:text-6xl leading-tight tracking-tight font-serif mb-6">
  Título Principal
</h1>

// Subtitle/Lead
<p className="text-xl text-muted-foreground leading-relaxed mb-8 font-light max-w-2xl">
  Resumo do artigo...
</p>

// Pull Quote
<blockquote className="my-8 border-l-4 border-primary bg-muted pl-6 pr-4 py-4 italic text-xl not-prose">
  <p className="m-0">Citação importante...</p>
</blockquote>
```

---

### 8. **Responsive Container**

```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
  {/* Content */}
</div>
```

**Valores padrão:**
- `max-w-7xl`: 80rem (1280px)
- `px-4`: Mobile padding
- `sm:px-6`: Small screens
- `lg:px-8`: Large screens
- `py-16`: 64px (6rem) vertical padding

---

## Transições & Animações

### Durações Padrão

| Duração | Uso |
|---------|-----|
| `duration-300` | Cores, backgrounds, opacities, small movements |
| `duration-500` | Moderate transitions |
| `duration-700` | Image zooms (elegante) |

### Easing

- Default: `ease-in-out` (recomendado)
- Linear: Para coisas lineares
- Custom: Via Framer Motion (quando implementar)

### Exemplo Completo

```tsx
<Link to={path} className="group block">
  <div className="aspect-[4/3] overflow-hidden bg-card rounded mb-4 relative">
    <ImageWithFallback
      src={imageUrl}
      alt={title}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </div>
  
  <CategoryLabel category={category} />
  
  <h3 className="mt-3 text-lg leading-tight group-hover:text-primary transition-colors duration-300">
    {title}
  </h3>
  
  <div className="mt-4 pt-3 border-t border-border/20 flex items-center gap-3 text-xs text-muted-foreground">
    <div className="flex items-center gap-1">
      <User className="h-3 w-3" />
      <span>{author}</span>
    </div>
  </div>
</Link>
```

---

## Color Tokens Utilizados

```css
/* Backgrounds */
.bg-background    /* Main background */
.bg-card          /* Card/elevated surfaces */
.bg-muted         /* Soft backgrounds */
.bg-muted/50      /* Semi-transparent */
.bg-secondary     /* Secondary action */

/* Text Colors */
.text-foreground  /* Main text */
.text-muted-foreground  /* Secondary text */
.text-primary     /* Accent/links */

/* Borders */
.border-border    /* Borders */
.border-border/30 /* Semi-transparent (30% opacity) */
.border-primary   /* Accent borders */

/* Accents */
.text-primary     /* Primary color */
.bg-primary       /* Primary backgrounds */
.text-accent      /* Accent text */
.text-secondary-foreground /* Secondary text color */
```

---

## Icons Reference

**Importar sempre de lucide-react:**

```tsx
import { 
  User, Calendar, Clock, 
  Share2, Bookmark, Download, 
  Search, Filter, ArrowRight,
  ChevronLeft, ChevronRight,
  ZoomIn, ZoomOut, Maximize2,
  Hash, Tag, FileText, BookOpen, File,
  Archive, Grid3X3, Mail,
  Heart, MessageSquare
} from "lucide-react"
```

**Sizing padrão:**
- Small: `h-3 w-3` (12px)
- Default: `h-4 w-4` (16px)
- Medium: `h-5 w-5` (20px)
- Large: `h-6 w-6` (24px)

---

## Accessibility Checklist

- ✅ Semantic HTML (`<article>`, `<section>`, `<header>`, `<nav>`)
- ✅ Image alt text sempre presente
- ✅ Color contrast > 4.5:1 para texto normal
- ✅ Focus states visíveis (ring-2)
- ✅ Disabled states claros
- ✅ Title attributes para buttons

---

## Performance Notes

- Imagens: Use `ImageWithFallback` para fallback handling
- Lazy loading: Implementar com Intersection Observer (futura otimização)
- CSS: Tailwind gera apenas classes utilizadas (purging automático)
- Re-renders: Usar `React.memo` para cards em listas longas (futura otimização)

---

## Exemplos de Uso

### Exemplo 1: Article Grid

```tsx
<section className="py-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12">
      <h2 className="text-2xl tracking-tight mb-2">Actualidade</h2>
      <p className="text-sm text-muted-foreground">Notícias do momento</p>
    </div>
    
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
      {articles.map(article => (
        <ArticleCard key={article.slug} {...article} />
      ))}
    </div>
  </div>
</section>
```

### Exemplo 2: Feature Hero

```tsx
<section className="border-b border-border/50 py-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <ArticleCard featured {...mainArticle} />
      </div>
      <div className="space-y-6 border-l border-border/30 pl-0 lg:pl-8">
        {secondaryArticles.map(article => (
          <ArticleCard key={article.slug} {...article} />
        ))}
      </div>
    </div>
  </div>
</section>
```

---

## Próximas Implementações

1. **Skeleton Loading**: Placeholder loaders para imagens
2. **Dark Mode**: Toggle de tema com context
3. **Animations**: Framer Motion para page transitions
4. **Forms**: Input components reutilizáveis
5. **Modals**: Dialog components
6. **Tooltips**: Hint tooltips com Popover

---

**Última Atualização**: Maio 2026
**Versão**: 1.0 (Initial Editorial Redesign)

