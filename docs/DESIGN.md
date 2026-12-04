# Diseño

Figma: key `LlQqLN3hEP1JJj2o7XtZRk`. El contrato de dirección está en la página "Read me" (3:140).

## Tesis
La cinta, la manga negra y las líneas de esparadrapo ya son una notación. Faixa usa solo esa. Evita la estética de gimnasio oscuro/rojo y el minimalismo zen beige.

## Tipografía
Bricolage Grotesque (display y ceremonia), Geist (UI), Geist Mono (solo datos reales).

| Estilo | Fuente | Tamaño / interlínea |
|---|---|---|
| display/xl | Bricolage ExtraBold (96pt opsz) | 64/64 |
| display/lg | Bricolage Bold | 44/46 |
| display/md | Bricolage Bold | 32/36 |
| title/lg | Bricolage SemiBold | 24/28 |
| title/md | Geist SemiBold | 20/26 |
| title/sm | Geist SemiBold | 16/22 |
| body/lg, md, sm | Geist Regular | 18/27, 16/24, 14/20 |
| label/md, sm | Geist Medium | 14/18, 12/16 |
| data/md, sm | Geist Mono Medium | 14/18, 12/16 |

Uso en CSS: `font: var(--text-body-md); letter-spacing: var(--tracking-body-md);`. display/xl añade `font-variation-settings: var(--variation-display-xl)`.

Sombras: `--shadow-sm` (Card raised), `--shadow-md` (Toast), `--shadow-lg` (Sheet / Dialog). Tomadas de los estilos de efecto de Figma. En modo Mat no tienen variante: sobre azul oscuro casi no se ven, así que la elevación en ceremonia depende del color de superficie, no de la sombra.

## Contorno de cinta
`--color-belt-outline` dibuja el borde de toda Belt Bar y Belt Badge. La cinta blanca sobre el canvas Light tiene contraste 1.08:1 y la azul sobre el canvas Mat 2.09:1; sin contorno, la notación central del producto no pasa WCAG 1.4.11 (3:1 para gráficos). Light: gi-500. Mat: mat-300. En Figma: variable `color/belt/outline` (colección Semantic), borde interior en Belt Bar y en la mini cinta de Belt Badge.

Grosor: **2 px** en Belt Bar hero (`--stroke-belt-hero`), porque en ceremonia la cinta es la protagonista y 1 px se leía como un filo de luz. **1 px** en Belt Bar compact y Belt Badge (`--stroke-belt`); en una cinta de 8 px de alto, 2 px se comerían la mitad del color. En Figma son las variables `stroke/belt` y `stroke/belt-hero` (Semantic, alias de `stroke/1` y `stroke/2`), enlazadas al grosor del borde de ambos componentes.

## Tokens: Figma ↔ código
- `design/tokens.css` es la versión en código de las variables de Figma. La sintaxis WEB de cada variable en Figma es el nombre exacto en CSS: lo que Dev Mode muestra se puede copiar.
- Dos capas. **Primitivas** (`--gi-*`, `--mat-*`, `--belt-*`, `--status-*`, `--space-<n>`, `--radius-<n>`, `--size-<n>`, `--stroke-<n>`): valores crudos. **Semánticas** (`--color-*`, `--space-xs…3xl`, `--radius-sm…full`, `--icon-*`, `--touch-*`, `--stroke-*`): apuntan a primitivas y cambian por modo. Los componentes usan semánticas; una primitiva solo cuando la escala no tiene el valor.
- Las cintas también tienen capa semántica (`--color-belt-*`), porque así las enlazan los componentes en Figma.
- `design/figma-variables.txt` es una copia de las variables de Figma. Después de cambiar variables en Figma, actualízala (instrucciones dentro del script) y ejecuta `python3 scripts/check-tokens.py`. Sale con error si hay nombres repetidos, tokens que faltan o valores distintos en cualquier modo.

## Páginas de componentes
Icons 5:2 · Button 6:2 · Icon Button 6:156 · Fields 7:2 · Segmented 7:132 · Badges & Chips 8:2 · Belt Bar 8:85 · Avatar & Card 9:2 · Rows 10:2 · Navigation 12:2 · Feedback 14:2 · Overlays & Data 16:2 · Photo 50:2

Los dos que cargan la tesis: **Belt Bar** (las stripes son dato) y **Requirement Row** (5 estados).

## Pantallas
| Flujo | Página | Pantallas |
|---|---|---|
| Invitación → promoción | 20:2 | S01 26:520 · S02 20:3 · S03 21:87 · S04 21:166 · S05 22:212 · S06 23:310 · S07 23:377 · S08 24:388 · S09 25:424 |
| Open Mat | 30:2 | O01 33:400 · O02 30:3 · O02b 30:251 · O03 31:214 · O04 32:262 · O05 32:383 · O06 33:533 · O07 34:539 |
| Administración | 38:2 | A01 41:932 · A02 38:3 · A03 39:165 · A04 39:535 · A05 40:710 |
| Perfil y estados | 44:2 | P01 44:3 · P02 44:218 · P03 46:211 · P04 46:426 · E01 47:385 · E02 47:478 · E03 47:577 |
| Asistencia (profesor, móvil) · primera versión | 149:3 | AT01 149:39 · AT02 149:202 · AT03 149:431. Componente local: Attendance Row 149:38 (un solo objetivo: la fila abre al alumno; "Here today" en la hoja) |

Prototipo continuo: página "Demo · Un día en Faixa" (53:3066).
