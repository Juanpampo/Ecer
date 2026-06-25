# Animación - Estilo Emil Kowalski

Cuando se invoque este skill, aplica estas reglas de animación y movimiento para crear interfaces que se sientan vivas, fluidas y de alta calidad.

## Principios fundamentales

- Las animaciones deben tener **propósito**: comunicar estado, guiar atención, dar feedback
- El movimiento debe sentirse **físico y natural**, no mecánico
- **Menos es más**: una animación bien ejecutada vale más que diez mediocres
- Las cosas que entran deben entrar **desde donde tienen sentido** espacialmente

## Timing y duración

| Tipo de animación | Duración |
|---|---|
| Micro-interacciones (hover, click) | 100–150ms |
| Transiciones de componentes | 200–300ms |
| Modales / drawers | 250–350ms |
| Transiciones de página | 300–500ms |
| Animaciones de entrada complejas | 400–600ms |

Nunca uses duraciones iguales para todo. Varía según el tamaño del elemento.

## Curvas de easing

```css
/* Para elementos que entran a la pantalla */
--ease-out: cubic-bezier(0, 0, 0.2, 1);

/* Para elementos que salen de la pantalla */
--ease-in: cubic-bezier(0.4, 0, 1, 1);

/* Para elementos que se mueven dentro de la pantalla */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Spring / rebote natural (preferido por Kowalski) */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

/* Ease suave para UI premium */
--ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

Evita `linear` y `ease` por defecto del navegador — se ven artificiales.

## Patrones de animación esenciales

### Fade + Scale (entrada de elementos)
```css
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.96) translateY(8px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
.element-enter {
  animation: fadeIn 250ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
```

### Hover con spring
```css
.card {
  transition: transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1),
              box-shadow 200ms ease-out;
}
.card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 12px 40px rgba(0,0,0,0.15);
}
```

### Botón con feedback táctil
```css
.button {
  transition: transform 100ms ease, background 150ms ease;
}
.button:hover  { transform: scale(1.02); }
.button:active { transform: scale(0.97); }
```

### Stagger (lista de elementos)
```css
/* Cada hijo aparece 60ms después del anterior */
.list-item:nth-child(1) { animation-delay: 0ms; }
.list-item:nth-child(2) { animation-delay: 60ms; }
.list-item:nth-child(3) { animation-delay: 120ms; }
```

### Skeleton loading
```css
@keyframes shimmer {
  from { background-position: -200% 0; }
  to   { background-position: 200% 0; }
}
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
```

## Reglas de Kowalski

1. **Nunca animes `width` o `height` directamente** — usa `transform: scaleX/scaleY` o `max-height` con overflow hidden
2. **Anima solo `transform` y `opacity`** — no disparan reflow, son 60fps garantizados
3. **Los elementos más grandes se mueven más lento** que los pequeños
4. **Los elementos que se van** deben irse más rápido que los que llegan (ease-in más rápido)
5. **Usa `will-change: transform`** solo cuando la animación ya está probada y necesita GPU
6. **El spring es tu mejor amigo** para interacciones directas del usuario (drag, swipe)

## Con Framer Motion (React)

```jsx
// Entrada con spring
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: "spring", stiffness: 300, damping: 24 }}
/>

// Hover premium
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
/>

// Stagger de lista
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
}
```

## Con CSS Transitions nativas

Prioriza CSS puro para hover y estados simples — reserva JS/Framer para animaciones de entrada/salida complejas o basadas en gestos.
