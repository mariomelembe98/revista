# 🎬 Guia de Animações & Transições - Revista Tempo

## Visão Geral

Este documento descreve as animações sugeridas para a Revista Tempo, prontas para implementação com **Framer Motion** ou **React Motion**.

---

## 1. Page Transitions

### Padrão: Fade + Subtle Vertical Shift

```typescript
// Entrada: fade in + slide up ligeiro
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
    },
  },
};

// Uso:
<motion.div
  initial="initial"
  animate="animate"
  exit="exit"
  variants={pageVariants}
>
  {children}
</motion.div>
```

---

## 2. Card Animations

### Article Card Hover

```typescript
// Lift effect com sombra
const cardVariants = {
  rest: {
    y: 0,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  hover: {
    y: -8,
    boxShadow: "0 20px 25px rgba(0,0,0,0.15)",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

// Uso com group-hover?
// Manter com CSS puro para performance
```

### Magazine Cover Hover

```typescript
// Scale + Shadow
const coverVariants = {
  rest: {
    scale: 1,
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  hover: {
    scale: 1.05,
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};
```

---

## 3. List Animations

### Stagger Effect

```typescript
// Container com stagger
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Item individual
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// Uso:
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {articles.map((article, index) => (
    <motion.div key={index} variants={itemVariants}>
      <ArticleCard {...article} />
    </motion.div>
  ))}
</motion.div>
```

---

## 4. Search Results Animation

### Resultados com Fade-In Staggered

```typescript
// Aparecem um por um
const resultsVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const resultItemVariants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};
```

---

## 5. Filter Animations

### Filter Panel Expand/Collapse

```typescript
const filterVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

// Tab switching
const tabVariants = {
  hidden: { opacity: 0, x: 10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: -10,
    transition: {
      duration: 0.2,
    },
  },
};
```

---

## 6. Reader Controls Animation

### Sidebar Slide In/Out

```typescript
const sidebarVariants = {
  hidden: {
    x: -300,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

// Thumbnails stagger in
const thumbnailContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const thumbnailVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};
```

---

## 7. Button Press Feedback

### Micro-interaction

```typescript
const buttonVariants = {
  rest: {
    scale: 1,
  },
  hover: {
    scale: 1.02,
    boxShadow: "0 8px 12px rgba(0,0,0,0.15)",
  },
  tap: {
    scale: 0.98,
  },
};

// Uso:
<motion.button
  variants={buttonVariants}
  initial="rest"
  whileHover="hover"
  whileTap="tap"
>
  Clique em mim
</motion.button>
```

---

## 8. Dropdown/Menu Animation

### Smooth Open/Close

```typescript
const dropdownVariants = {
  hidden: {
    opacity: 0,
    y: -10,
    pointerEvents: "none",
  },
  visible: {
    opacity: 1,
    y: 0,
    pointerEvents: "auto",
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
};

// Items stagger
const menuItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const menuVariants = {
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};
```

---

## 9. Modal/Dialog Animation

### Overlay + Content

```typescript
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.2,
    },
  },
};

const contentVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
      delay: 0.1,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: {
      duration: 0.2,
    },
  },
};
```

---

## 10. Scroll-Triggered Animations

### InView Effects

```typescript
// Para usar com framer-motion + react-intersection-observer
import { useInView } from "react-intersection-observer";

const Animation = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
    >
      Content
    </motion.div>
  );
};
```

---

## 11. Image Loading Animation

### Blur to Sharp Transition

```typescript
const imageVariants = {
  loading: {
    filter: "blur(10px)",
    opacity: 0.7,
  },
  loaded: {
    filter: "blur(0px)",
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

// Use com onLoadingComplete
<motion.img
  variants={imageVariants}
  initial="loading"
  animate="loaded"
  onLoadingComplete={() => {}}
/>
```

---

## 12. Skeleton Loading

### Shimmer Effect

```typescript
const skeletonVariants = {
  shimmer: {
    backgroundPosition: ["0% 0%", "100% 0%"],
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};

// CSS Background
// background: "linear-gradient(90deg, #f0f0f0 0%, #e0e0e0 50%, #f0f0f0 100%)"
```

---

## Implementação Passo-a-Passo

### 1. Instalar Framer Motion

```bash
npm install framer-motion
```

### 2. Importar e Usar

```tsx
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";

const Component = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      Content
    </motion.div>
  );
};
```

### 3. Wrap Routes

```tsx
<AnimatePresence mode="wait">
  <Routes>
    <Route path="/home" element={<HomePage />} />
    <Route path="/artigo/:slug" element={<ArticlePage />} />
    {/* ... */}
  </Routes>
</AnimatePresence>
```

---

## Performance Tips

1. **Use `layout` judiciosamente** - Pode ser pesado em listas grandes
2. **GPU acceleration** - Anime `transform` e `opacity` em vez de layout
3. **Throttle expensive animations** - Use `reduceMotion` para acessibilidade
4. **Test em mobile** - Reduza complexidade para devices baixos

---

## Prefers Reduced Motion

```typescript
import { useReducedMotion } from "framer-motion";

const Component = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
      }}
    >
      Content
    </motion.div>
  );
};
```

---

## Timeline Sugerida

1. **Fase 1** (Semana 1): Page transitions + Card hovers
2. **Fase 2** (Semana 2): List stagger + Search results
3. **Fase 3** (Semana 3): Reader sidebar + Filters
4. **Fase 4** (Semana 4): Polish + Accessibility

---

## Recursos

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Animation Principles](https://material.io/design/motion/)
- [Web Animation Performance](https://web.dev/animations-guide/)

---

## Conclusão

Estas animações estão prontas para implementação e seguem padrões de design estabelecidos. Começar simples e adicionar complexidade conforme necessário.

**Happy animating! 🎬**

