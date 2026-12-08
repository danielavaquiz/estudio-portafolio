# Reglas del proyecto

La versión **v1-why-studio** (tag de git) es la aprobada. Para volver a ella: `git checkout v1-why-studio`.

**No hacer cambios fuertes** en colores, animaciones, formas ni distribución a menos que la dueña del proyecto lo pida explícitamente.

Sí se pueden hacer, sin preguntar, cambios pequeños y de contenido: textos, nombres, correo y redes, imágenes de proyectos (`imgs` en `main.js`), descripciones y correcciones de errores que no alteren el diseño.

Ante cualquier duda sobre si un cambio es "fuerte", preguntar antes de hacerlo.

## Paleta de marca (códigos exactos)
- Principales: azul `#276ab8`, naranja `#e4a052`, terracota `#de592f`.
- Complementarios: verde `#5bb086`, celestito `#8aaec7`.
- Neutros: crema `#fdf8f5` / `#f8eee8` y negro para texto. Fondos suaves = tinte del celestito (`#dbe5ec`).
Usar siempre estos códigos; definidos como variables al inicio de `styles.css` y constantes en `main.js`.

## Logotipos e intro (no modificar)
- `img/logo-principal.webp`: logotipo principal, protagonista de la intro de la puerta. No redibujarlo, deformarlo ni cambiar sus colores. La puerta se construye recortando el propio logotipo.
- `img/logo-secundario-azul.png` / `logo-secundario-blanco.png`: logotipo secundario (extraído de la hoja de identidad con transparencia). Se usa en el menú.
- La intro vive en `main.js` (`runIntro`) y en la sección "intro: puerta" de `styles.css`. Se puede saltar con el botón o con Esc, y con `#sin-intro` en la dirección.
