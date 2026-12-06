<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Dulces Pétalos

Catálogo web de la floristería Dulces Pétalos en Next.js: un listado de productos con buscador y una página de detalle.

Plan de trabajo: [docs/plan.md](docs/plan.md)

Decisiones: [docs/decisions.md](docs/decisions.md)

Producción (Vercel): https://dulces-petalos-asantinos.vercel.app/

## Alcance

### API

- Listado: `GET https://dulces-petalos.jakala.es/api/v1/product`
- Detalle: `GET https://dulces-petalos.jakala.es/api/v1/product/:id`

### Pantallas

- **Listado**: todos los productos de la API en una rejilla responsive de 3 por fila como máximo, con un buscador que filtra por nombre o nombre científico. Cada producto enlaza a su detalle.
- **Detalle**: imagen, nombre, nombre científico, precio, riegos por semana y tipo de fertilizante, con navegación para volver al listado. Los datos se piden a `/product/:id`.
- **Header** con el logo en todas las páginas.

### Diseño

En `docs/design` está la referencia de cada pantalla:

- `list-desktop.png`
- `list-mobile.png`
- `detail-desktop.png`
- `detail-mobile.png`

Míralas antes de maquetar una pantalla y respeta el diseño tal cual.

### Fuera del alcance

- El carrito: el botón se ve pero no hace nada.
- La altura del producto: la API la devuelve, pero no sale en los diseños.
- Login y pedidos.
- Cualquier cosa que no aparezca en los diseños.

## Reglas

### Arquitectura

```
src/
├── app/                      # solo rutas
├── features/<feature>/
│   ├── domain/
│   ├── application/
│   ├── infrastructure/
│   └── ui/
└── shared/
    ├── ui/
    ├── lib/
    └── styles/
```

- Las dependencias apuntan hacia `domain`.
- La API solo se llama desde `infrastructure`, a través del puerto `ProductRepository`.
- `src/app/` solo tiene rutas.

### Idioma

- Código, nombres y commits en inglés, con [Conventional Commits](https://www.conventionalcommits.org/).
- Textos de la interfaz en español.

### Nombres de archivo

- camelCase: `productRepository.ts`, `formatPrice.ts`.
- PascalCase para los componentes y sus estilos: `ProductCard.tsx`, `ProductCard.module.css`.
- En `src/app/`, los nombres que exige Next.js: `page.tsx`, `layout.tsx`, `not-found.tsx`.

### Componentes

- Cada componente va en su carpeta, con su estilo y su test: `SearchBox/SearchBox.tsx`, `SearchBox/SearchBox.module.css` y `SearchBox/SearchBox.test.tsx`.
- Los iconos van en `src/shared/ui/icons/`.
- Lo que no es un componente va suelto en `ui/`, con su test al lado: `careInstructions.ts`.
- Sin archivos `index`: se importa el archivo directamente, `@/shared/ui/Header/Header`.

### Estilos

- CSS Modules, clases BEM y variables de `src/shared/styles/tokens.css`.
- Si existe un token, no se usan valores sueltos.

### Tests

- Los tests van al lado del archivo que prueban.
- Los tests end-to-end van en `e2e/`, con nombres `*.spec.ts`.
- En la lógica, primero el test.

### Forma de trabajo

- Seguimos el orden de [docs/plan.md](docs/plan.md).
- Trabaja solo en el paso que te pida y, cuando te diga que está terminado, márcalo como hecho.

### Prohibido

- Añadir dependencias sin preguntarme.
- Hacer fetch desde componentes.
- Implementar funcionalidades fuera del alcance.
- Hacer commits: solo haces commits cuando te lo pido.
- Hacer cambios grandes sin explicarme antes el plan.

## Comandos

- `npm run dev`
- `npm run build`
- `npm run start`: arranca la app compilada con `npm run build`.
- `npm run lint`
- `npm run typecheck`: comprueba los tipos de TypeScript (lo usa el CI).
- `npm run format`: formatea el código con Prettier.
- `npm run format:check`: comprueba el formato sin cambiar nada (lo usa el CI).
- `npm run test`: ejecuta los tests una vez (lo usa el CI).
- `npm run test:watch`: ejecuta los tests en modo watch.
- `npm run test:e2e`: ejecuta los tests end-to-end con Playwright, contra la API real (lo usa el CI). Si la app ya está en marcha en el puerto 3000, por ejemplo con `npm run dev`, usa esa; si no, la compila y la arranca.

## CI

`.github/workflows/ci.yml` se ejecuta en cada push a `main` y en cada pull request, con dos trabajos en paralelo:

- **Checks**: lint, format:check, typecheck, test y build.
- **E2E**: los tests end-to-end en Chromium, en escritorio y en móvil. Si fallan, sube las trazas de `test-results/` como artefacto.

## Variables de entorno

Copia `.env.example` a `.env.local` y rellena los valores.

- `API_BASE_URL`: URL base de la API. Solo se usa en el servidor, por eso no lleva el prefijo `NEXT_PUBLIC_`.
- `NODE_TLS_REJECT_UNAUTHORIZED=0`: **temporal**. El certificado HTTPS de la API caducó el 2 de abril de 2026 y esta variable desactiva la verificación de certificados en todas las conexiones HTTPS del servidor. Está definida en `.env.local`, en el CI y en Vercel, y hay que quitarla de los tres sitios en cuanto se renueve el certificado.
  - Sin ella, las llamadas del servidor a la API fallan con `CERT_HAS_EXPIRED`, en local y en Vercel.
