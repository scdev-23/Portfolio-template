# Portfolio Template · React + TypeScript + Vite

Plantilla de portfolio personal de una sola página, con secciones de Inicio, Sobre mí, Proyectos y Contacto. Liviana (sin librerías de UI), con CSS Modules, carruseles accesibles (teclado, swipe y lectores de pantalla) y visor de imágenes ampliadas.

Todo el contenido es de ejemplo: nombres, clientes, logos y capturas son ficticios.

## Empezar

```bash
npm install
npm run dev
```

Para generar la versión de producción: `npm run build` (queda en `dist/`).

## Personalizar

Casi todo se cambia en `src/data/`, sin tocar componentes:

| Qué | Dónde |
| --- | --- |
| Email y LinkedIn | `src/data/contacto.ts` |
| Tu nombre y presentación (slider de Sobre mí) | `src/data/sobreMi.ts` |
| Stack tecnológico por área (slider del Hero) | `src/data/stack.ts` |
| Proyectos, clientes, logos y capturas | `src/data/proyectos.ts` |
| Nombre de la marca | `src/components/Brand/Brand.tsx` y `<title>` en `index.html` |
| Texto del Hero / Sobre mí / Contacto | `src/components/Hero`, `About`, `Contact` |
| Colores, tipografías y espaciados | variables en `src/index.css` |

### Imágenes

- **Logos de clientes**: en `src/assets/logos/`, se importan en `proyectos.ts`. Se muestran en un recuadro cuadrado de 64×64.
- **Capturas de proyectos**: en `public/img/...` y se referencian con ruta absoluta (`/img/proyectos/dashboard.svg`). Las capturas anchas se anclan a la izquierda; para capturas de celular usá `posicion: 'center top'`.
- **Foto de Sobre mí**: `public/img/sobre-mi.svg`, se pasa en la prop `foto` de `About.tsx`. Funciona mejor una foto vertical con la cara arriba (el texto va abajo).
- **Logo / favicon**: `src/assets/logo.svg` y `public/favicon.svg`.

Las imágenes incluidas son SVG genéricos creados para esta plantilla, libres de usar.

## Licencia

[MIT](LICENSE)
