# Frontend Design Skill

Cuando se invoque este skill, aplica las siguientes reglas de diseño en todo el código frontend que generes.

## Tipografía

- Usa una escala tipográfica clara: 12, 14, 16, 18, 24, 32, 48, 64px
- Máximo 2 familias de fuentes por proyecto (una para títulos, una para cuerpo)
- Interlineado (line-height): 1.5 para cuerpo, 1.2 para títulos
- Longitud de línea ideal: 60–80 caracteres
- Jerarquía visual clara: H1 > H2 > H3 > body > caption

## Colores

- Regla 60-30-10: 60% color base/neutro, 30% color secundario, 10% acento
- Siempre define estados: default, hover, active, disabled, focus
- Contraste mínimo WCAG AA: 4.5:1 para texto normal, 3:1 para texto grande
- Usa variables CSS (`--color-primary`, `--color-surface`, etc.)
- Nunca uses más de 5 colores principales en una interfaz

## Espaciado y estructura

- Sistema de 8px: todos los márgenes y paddings deben ser múltiplos de 8 (8, 16, 24, 32, 48, 64)
- Alineación consistente con grid (12 columnas para desktop, 4 para mobile)
- Espacio en blanco (whitespace) es contenido, no vacío
- Agrupa elementos relacionados, separa los no relacionados
- Componentes de igual jerarquía deben tener el mismo espaciado entre sí

## Detalles visuales

- Border-radius consistente en todo el sistema (elige uno: 4px, 8px, 12px, o 16px)
- Sombras con propósito: usa elevación para indicar jerarquía (z-index visual)
- Iconos del mismo set, mismo tamaño base (20px o 24px)
- Bordes: úsalos con moderación, prefiere el espacio para separar elementos
- Imágenes: siempre con aspect-ratio definido, nunca estiradas

## Reglas de interacción visual

- Todo elemento clicable debe tener cursor: pointer y estado hover visible
- Transiciones suaves en hover: 150–200ms ease
- Focus ring visible para accesibilidad (no quites outline sin reemplazarlo)
- Estados de carga y error siempre definidos

## CSS/Tailwind

- Prefiere clases utilitarias consistentes sobre estilos inline
- Extrae componentes cuando el mismo patrón se repite 3+ veces
- Mobile-first: diseña desde el breakpoint más pequeño hacia arriba
