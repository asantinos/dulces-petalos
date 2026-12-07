# Dulces Pétalos

[![CI](https://github.com/asantinos/dulces-petalos/actions/workflows/ci.yml/badge.svg)](https://github.com/asantinos/dulces-petalos/actions/workflows/ci.yml)

Catálogo web de la floristería Dulces Pétalos, hecho con Next.js: un listado de productos con buscador y una página de detalle para cada uno.

**En producción:** https://dulces-petalos-asantinos.vercel.app/

## Puesta en marcha

Hace falta Node.js 24.15 o superior, con npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

La app queda en http://localhost:3000. `.env.local` tiene dos variables:

- `API_BASE_URL`: la URL base de la API. Solo la usa el servidor.
- `NODE_TLS_REJECT_UNAUTHORIZED=0`: **temporal**. El certificado HTTPS de la API caducó el 2 de abril de 2026, y sin esta variable el servidor no puede llamar a la API. Hay que quitarla en cuanto lo renueven (ver [decisiones](docs/decisions.md)).

## Scripts

| Script                 | Qué hace                                              |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Arranca la app en modo desarrollo.                    |
| `npm run build`        | Compila la app para producción.                       |
| `npm run start`        | Arranca la app compilada.                             |
| `npm run lint`         | Pasa ESLint.                                          |
| `npm run typecheck`    | Comprueba los tipos de TypeScript.                    |
| `npm run format`       | Formatea el código con Prettier.                      |
| `npm run format:check` | Comprueba el formato sin cambiar nada.                |
| `npm run test`         | Ejecuta los tests unitarios y de componentes una vez. |
| `npm run test:watch`   | Ejecuta los mismos tests en modo watch.               |
| `npm run test:e2e`     | Ejecuta los tests end-to-end con Playwright.          |

La primera vez, antes de los tests end-to-end, hay que instalar Chromium con `npx playwright install chromium`. Si la app ya está en marcha en el puerto 3000, los tests la usan; si no, la compilan y la arrancan.

## Tecnologías

- **Next.js 16**, con App Router y Server Components, **React 19** y **TypeScript**.
- **CSS Modules**, con clases BEM y los tokens del diseño en `src/shared/styles/tokens.css`.
- **Vitest** y **Testing Library** para los tests unitarios y de componentes.
- **Playwright** y **axe** para los tests end-to-end y de accesibilidad.
- **ESLint** y **Prettier**.

En producción, las únicas dependencias son Next.js, React y React DOM.

## Arquitectura

```
src/
├── app/                  # solo rutas: listado, detalle, error y 404
├── features/products/
│   ├── domain/           # el modelo Product y el puerto ProductRepository
│   ├── application/      # la búsqueda de productos
│   ├── infrastructure/   # el adaptador de la API, que valida lo que devuelve
│   └── ui/               # los componentes del listado y del detalle
└── shared/
    ├── ui/               # header, migas de pan, iconos…
    ├── lib/              # formatPrice
    └── styles/           # tokens y estilos globales
```

Las dependencias apuntan hacia `domain`. Las páginas de `app/` piden los datos en el servidor: el listado, con `searchProducts`, y el detalle, directamente al repositorio. Las dos pasan por el puerto `ProductRepository`, y solo su adaptador, en `infrastructure`, llama a la API. Los componentes no hacen fetch: reciben los productos por props.

## Decisiones principales

El detalle y el porqué de cada una están en [docs/decisions.md](docs/decisions.md).

- **La búsqueda se filtra en el servidor.** Vive en la URL (`?q=`), así que se puede compartir, el formulario busca sin JavaScript y el navegador recibe solo los productos que se muestran.
- **El diseño, tal cual.** Los precios salen como en el diseño («€4.95») y los datos, tal como vienen de la API, aunque llame «Elecho» al helecho.
- **Lo que el diseño no muestra.** 2 columnas en tablet, la sombra de la primera tarjeta como estado hover, la imagen del detalle con su proporción natural, y los estados de carga (un esqueleto con shimmer), error, 404 y búsqueda sin resultados, con los estilos de la web.
- **Accesibilidad.** Un anillo de foco igual en todos los navegadores y un estado oculto que anuncia lo que encuentra cada búsqueda. El borde del buscador sigue el diseño, aunque no llega al contraste que pide WCAG.
- **Los productos no válidos de la API se descartan**, para que uno mal formado no tumbe el listado.
- **Tests end-to-end contra la API real**, que leen los productos de la página para no depender del catálogo.
- **Una excepción temporal**: la verificación de certificados está desactivada en el servidor mientras siga caducado el de la API.

## Tests

- **Unitarios y de componentes**, con Vitest: al lado de cada archivo.
- **End-to-end**, con Playwright: en `e2e/`, contra la API real, en Chromium con tamaño de escritorio y de móvil. Recorren el listado, la búsqueda, el detalle y el 404, y pasan axe con las reglas WCAG 2.2 A y AA.

## CI y despliegue

GitHub Actions ejecuta dos trabajos en paralelo en cada push a `main` y en cada pull request: uno con lint, formato, tipos, tests y build, y otro con los tests end-to-end. Si fallan los end-to-end, guarda sus trazas como artefacto.

La app está desplegada en Vercel: https://dulces-petalos-asantinos.vercel.app/

## Rendimiento

PageSpeed Insights del listado en producción, el 6 de diciembre de 2026:

|           | Rendimiento | Accesibilidad | Prácticas recomendadas | SEO |
| --------- | ----------- | ------------- | ---------------------- | --- |
| Móvil     | 99          | 100           | 100                    | 100 |
| Ordenador | 100         | 100           | 100                    | 100 |

[Repetir el análisis en PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fdulces-petalos-asantinos.vercel.app%2F)

## Qué mejoraría con más tiempo

- **Una API falsa para los tests end-to-end**, para probar los errores y la carga sin depender de que la API real responda.
- **Tests end-to-end en Firefox y Safari**: ahora solo usan Chromium, y Playwright también tiene Firefox y WebKit.
- **Tests visuales contra los diseños**, con las capturas de Playwright, para detectar cambios de maquetación.
- **Validar solo lo que se muestra**: un producto sin altura desaparecería del listado, aunque la altura no sale en la interfaz.
- **El contraste del borde del buscador**: proponer al diseño Neutral/600, que llega a 3,27:1.
- **Datos de usuarios reales**: PageSpeed no tiene datos de campo de la web. Con Vercel Speed Insights se medirían las Core Web Vitals de las visitas reales.
- **Publicar en producción solo si pasa el CI**: ahora Vercel publica cada push a `main` aunque fallen los tests. Con las Deployment Checks de Vercel, esperaría a los dos trabajos del CI antes de asignar el dominio de producción (ver [decisiones](docs/decisions.md)).

## Cómo he trabajado con la IA

He desarrollado el proyecto con **Claude Code** como agente, con este método:

- **[AGENTS.md](AGENTS.md) como contexto y reglas**: el alcance, la arquitectura, las convenciones y lo que el agente no puede hacer sin preguntarme, como añadir dependencias o hacer commits. `CLAUDE.md` solo lo importa.
- **Un plan por pasos**, en [docs/plan.md](docs/plan.md). En cada paso, el agente me presentaba su plan y yo lo revisaba antes de que lo ejecutara.
- **[docs/decisions.md](docs/decisions.md)** para las decisiones que no se deducen del código, apuntadas en el paso en que se tomaban.
- **Tests primero** en la lógica: el test, comprobar que falla y después la implementación.
- **Un commit por paso, como norma**, con Conventional Commits y Claude como coautor.

Algunos ejemplos de cuándo lo corregí:

- **Los nombres de la API**: el agente proponía llamar `scientificName` e `imageUrl` a `binomialName` e `imgUrl` en el modelo. Le pedí mantener los nombres de la API, para que coincidan.
- **user-event en vez de fireEvent**: en los tests del buscador cambió `user-event` por `fireEvent`, porque con los temporizadores falsos de Vitest se quedaba esperando. Le indiqué cómo configurarlo, con `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })`, para seguir probando como teclea una persona.
- **Caracteres invisibles**: en un test end-to-end, la expresión que quita los acentos tenía los caracteres combinantes escritos tal cual, invisibles, en lugar de como escapes Unicode.

Los tests también encontraron problemas: el test end-to-end sin JavaScript descubrió que, con el JavaScript desactivado, los resultados pueden quedarse en el esqueleto de carga por el `Suspense` del listado. Decidí mantenerlo y documentarlo, porque es un caso raro.

## Documentación

- [docs/decisions.md](docs/decisions.md): las decisiones y su porqué.
- [docs/plan.md](docs/plan.md): los pasos del proyecto.
- [docs/design/](docs/design): los diseños de referencia, en escritorio y en móvil.
- [AGENTS.md](AGENTS.md): el alcance y las reglas del proyecto.
