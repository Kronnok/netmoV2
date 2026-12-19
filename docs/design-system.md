# Sistema de diseño de NetMO

Este documento describe el sistema visual vigente y sus invariantes. Los valores ejecutables viven en [`frontend/styles.css`](../frontend/styles.css); actualizá ambos cuando cambien los tokens.

## Contexto y principios

NetMO es una herramienta institucional para consultar disponibilidad, reservar notebooks, gestionar préstamos y resolver tareas administrativas. Priorizá claridad operativa, lectura rápida, estados inequívocos y acciones cómodas en pantallas pequeñas. No conviertas el producto en una landing comercial ni elimines las diferencias funcionales entre roles.

## Tipografía y superficies

| Uso | Token | Valor actual |
|---|---|---|
| Títulos | `--font-display` | Sora |
| Texto y controles | `--font-body` | Inter |
| Identificadores y valores tabulares | `--font-mono` | JetBrains Mono |
| Fondo claro / superficies | `--bg`, `--surface`, `--surface-2` | `#f4f6f7`, `#ffffff`, `#f8f9fa` |
| Texto / texto secundario | `--text`, `--text-muted` | `#20262e`, `#626d78` |
| Marca | `--brand` | `#315ce8` |

En tema oscuro se usan fondos grafito neutros (`#121518`), superficies elevadas y texto claro (`#f1f3f5`). Reservá el tinte de color para los acentos propios de cada rol. Conservá el contraste y no uses el color como único indicador de estado.

## Estructura del dashboard

- En escritorio, administración conserva la navegación arriba como panel de control; alumno y profesor usan una columna lateral enfocada en sus tareas.
- En pantallas menores a 900 px, todos los roles usan una franja superior con desplazamiento horizontal; no ocultes enlaces del rol.
- La bienvenida del rol precede las métricas. El panel del alumno/profesor conserva actividad y tareas propias; el panel admin prioriza inventario y acciones operativas.
- Usá iconos SVG lineales y decorativos con `aria-hidden="true"`; el texto visible debe identificar siempre la acción. El frontend actual es HTML/CSS/JavaScript nativo, no agregues React Icons como dependencia para iconografía aislada.

## Identidad por rol

Los acentos ayudan a reconocer el contexto, pero no reemplazan títulos, etiquetas ni permisos:

| Rol | Tema claro | Tema oscuro | Enfoque de la experiencia |
|---|---|---|---|
| Alumno | Verde `#0f7a45`; navegación verde grafito `#15372b` | Verde claro `#4ade95`; navegación `#10291f` | Disponibilidad, reservas individuales, préstamos propios y tickets |
| Profesor | Violeta `#6d28d9`; navegación violeta grafito `#261c37` | Violeta claro `#b294f5`; navegación `#1d162b` | Funciones comunes y solicitudes de equipos por curso |
| Admin | Rojo de estado `#b42318`; navegación clara `#f7f8f9` | Rojo claro `#ff7a72`; navegación grafito `#171a1e` | Operación de usuarios, inventario, entregas, tickets y demoras |

La navegación y el banner de administración se adaptan al tema; el rojo marca contexto o estado, no debe convertirse en el color de todas las acciones.

## Componentes y adaptación

- Usá las superficies, bordes y radios existentes (`--surface`, `--border`, `--radius-*`) antes de introducir valores nuevos.
- En tablas densas, mantené encabezados y acciones fáciles de localizar; en móvil, evitá que una tabla ancha desborde toda la página.
- Conservá estados legibles para disponible, prestada, mantenimiento y pendiente de devolución.
- Revisá al menos 320, 390, 768, 1024 y 1440 px; comprobá foco visible, etiquetas, contraste y movimiento reducido.
- No ocultes contenido o acciones esenciales por rol o tamaño de pantalla. La autorización real siempre corresponde al backend.
