# Decisiones

Decisiones del proyecto que no se deducen del código. El alcance y las reglas están en [AGENTS.md](../AGENTS.md).

## La altura no sale en la interfaz

La API devuelve la altura de cada producto (`heightInCm`), pero los diseños del detalle no la muestran, así que seguimos el diseño. El campo sigue en el modelo `Product` para que coincida con la API.

## «Elecho» se muestra como viene de la API

La API llama «Elecho» al helecho (_Pteridium Aquilinum_), y el diseño del listado lo escribe «Helecho». Mostramos los datos tal como vienen, sin corregirlos en la web. Por eso una búsqueda de «helecho» no lo encuentra, y sí «elecho» o «pteridium».

## Los productos no válidos de la API se descartan

El adaptador de la API comprueba cada producto antes de dárselo a la web (`parseProduct`). Si un producto del listado no es válido, por ejemplo porque le falta el precio, lo descarta y lo apunta en el log del servidor, para que un producto mal formado no tumbe el catálogo entero. En el detalle no hay nada que mostrar sin el producto, así que uno no válido muestra la página de error.

Se comprueban todos los campos del modelo, también la altura, aunque no se muestra. Por eso un producto sin altura también desaparecería del listado.

## Precios con el formato del diseño

Los diseños muestran los precios como «€4.95», no con el formato español «4,95 €». `formatPrice` sigue el diseño.

## La búsqueda se filtra en el servidor

La búsqueda vive en la URL (`?q=`). La página la lee en el servidor, pide los productos al repositorio y devuelve solo los que coinciden. Al principio planteamos filtrar en el navegador, que con 8 productos es instantáneo, pero elegimos el servidor porque:

- es el patrón que recomienda Next.js para buscar con parámetros de la URL;
- el formulario busca sin JavaScript: manda la búsqueda a `?q=` y el servidor filtra los productos;
- el navegador recibe solo los productos que se muestran, no el catálogo entero;
- si el catálogo crece, basta con pasar la búsqueda a la API, sin cambiar la interfaz.

A cambio, cada búsqueda es una petición al servidor de Next (tras 300 ms sin escribir). No llega a la API, porque sus datos están en caché una hora.

Con el JavaScript desactivado en el navegador, los resultados pueden quedarse en el esqueleto de carga. Si los productos no están listos cuando React empieza a enviar la página, los manda después en un bloque oculto, con un script que los pone en el lugar del esqueleto, y sin JavaScript ese script no se ejecuta. Lo aceptamos porque es un caso raro.

## La sombra de la primera tarjeta es el hover

En el diseño de escritorio solo la primera tarjeta tiene una sombra bajo la imagen, y en el de móvil no la tiene ninguna. La interpretamos como el estado hover, pero en lugar de sombrear la imagen, el hover marca más la sombra de la propia tarjeta: sutil, pero se nota. Aparece al pasar el ratón por una tarjeta, y también cuando la tarjeta tiene el foco del teclado. Esa sombra no tiene token, así que está en `ProductCard.module.css` con un comentario.

## Dos columnas en tablet

Los diseños solo muestran el escritorio, con 3 columnas, y el móvil, con 1. En tablet la rejilla tiene 2 columnas desde 48rem (768px), y 3 desde 64rem (1024px). A 768px salen tarjetas de 356px, casi como la de móvil (361px). Con 3 columnas serían de 229px y la imagen quedaría muy estrecha.

## La imagen del detalle, con su proporción natural

En el diseño de escritorio, la imagen del detalle mide 600×905px, que es justo la proporción de la foto del aloe que da la API (199×300). La mostramos entera y con su proporción natural, sin recortarla en un marco fijo, así que las fotos apaisadas, como la de la rosa de damasco, salen más bajas. Desde 48rem el detalle va en dos columnas, con la imagen en la mitad izquierda. En móvil la imagen mide 250px de alto y se recorta, como en el diseño.

La API no da el tamaño de las imágenes, así que `width` y `height` solo reservan el hueco (600×900) mientras la imagen carga, y con `height: auto` el navegador usa su proporción real en cuanto llega. En escritorio la imagen está sola en su columna, así que si cambia de alto no se mueve nada más.

## Estados que no están en el diseño

Los diseños no muestran qué pasa mientras cargan los datos, cuando falla la API, cuando una página no existe o cuando una búsqueda no encuentra nada. Los resolvemos con los estilos que ya usa la web: textos centrados, el gris de `--color-placeholder` y la acción con la forma del botón «Añadir al carrito».

- **Carga del listado**: un esqueleto de 6 tarjetas grises del mismo tamaño que las reales, que anuncia «Cargando productos…» a los lectores de pantalla. Una franja de luz suave recorre cada tarjeta de izquierda a derecha (shimmer), salvo si el sistema pide reducir el movimiento (`prefers-reduced-motion`). Va en un `Suspense` alrededor de los resultados, no en un `loading.tsx`: ese archivo envolvería la página entera y, como cada búsqueda cambia `?q=`, el buscador desaparecería mientras se escribe. Mientras carga una búsqueda se siguen viendo los resultados anteriores. Sin JavaScript, la página puede quedarse en el esqueleto (ver «La búsqueda se filtra en el servidor»).
- **Carga del detalle**: no tiene. Las páginas se generan en el build y los enlaces las precargan enteras, así que se abren al momento. Además, un `loading.tsx` empezaría a enviar la página con estado 200 antes de saber si el producto existe, y un id que no existe dejaría de devolver 404.
- **Error**: `app/error.tsx` sirve para el listado y para el detalle. Dice que no se ha podido cargar la página y ofrece «Reintentar», que vuelve a pedir los datos. El header se mantiene.
- **404**: `app/not-found.tsx` sirve para los productos que no existen y para cualquier dirección que no sea una página, con un enlace a todos los productos. Devuelve el estado 404.
- **Búsqueda sin resultados**: un mensaje con la búsqueda, una sugerencia y un enlace a todos los productos. Los lectores de pantalla lo oyen por el estado de la búsqueda (ver «Accesibilidad»).

## Accesibilidad

Lo que ya cumplía la web: las zonas de la página (`header`, `main`, la búsqueda y las migas de pan), un `h1` por página, el orden del teclado, los textos alternativos, el contraste de los textos (el más bajo, 5,97:1) y la página a 320px sin scroll horizontal. Además:

- **Foco del teclado**: los diseños no lo muestran. Usamos un anillo de 2px con el color primario (`--color-focus`), igual en todos los navegadores, porque el de cada navegador es distinto y puede ser fino y de poco contraste. En la tarjeta, el anillo rodea la tarjeta entera, que es lo que abre el enlace, y no solo el nombre.
- **Resultado de la búsqueda**: un texto oculto con `role="status"` anuncia lo que encuentra cada búsqueda, como «3 productos para «rosa»» o «No hay productos que coincidan con «xyz».». Se queda en la página de una búsqueda a otra y solo cambia su texto, porque un `role="status"` que aparece ya con su texto no siempre se lee. Por eso el mensaje visible de la búsqueda sin resultados no lleva `role="status"`: se oiría dos veces.
- **La rejilla también es una lista en Safari**: Safari no trata como lista un `ul` sin viñetas, así que la rejilla lleva `role="list"`. Las migas de pan no lo necesitan, porque están dentro de un `nav`.
- **El borde del buscador, como en el diseño**: `#bbbbbb` sobre blanco da 1,92:1, por debajo del 3:1 que pide WCAG para el borde de un campo. Lo mantenemos como en el diseño. Con Neutral/600 llegaría a 3,27:1.
- **Los nombres científicos, sin `lang="la"`**: WCAG no lo pide para términos técnicos, y casi ningún lector de pantalla tiene voz en latín.
- **Sin enlace para saltar al contenido**: antes del contenido solo está el logo, una sola parada del teclado.

## Tests end-to-end contra la API real

Los tests de `e2e/` usan la API real. Es el servidor el que llama a la API, así que Playwright no puede simular sus respuestas desde el navegador; para eso haría falta montar una API falsa. A cambio, si la API se cae, estos tests fallan aunque la web esté bien.

Para que no se rompan si cambia el catálogo, los tests no fijan nombres de productos: los leen de la propia página. Por ejemplo, buscan con el nombre de la primera tarjeta. Los únicos textos fijos son los de la interfaz.

Se ejecutan en Chromium con dos tamaños, escritorio y móvil, y pasan axe (`@axe-core/playwright`) por el listado, la búsqueda sin resultados, el detalle y el 404, con las reglas WCAG 2.2 A y AA. axe no sustituye el repaso manual de «Accesibilidad»: por ejemplo, no mide el contraste de los bordes.

## El certificado caducado de la API

El certificado HTTPS de la API caducó el 2 de abril de 2026, y desde entonces Node rechaza las llamadas del servidor a la API con `CERT_HAS_EXPIRED`. Mientras no lo renuevan, la variable `NODE_TLS_REJECT_UNAUTHORIZED=0` desactiva la verificación de certificados.

El riesgo es que la desactiva en todas las conexiones HTTPS del servidor, no solo en las de la API: por ejemplo, también en la descarga de las fuentes de Google durante el build. Lo aceptamos porque es temporal, y la variable está solo donde hace falta: en `.env.local`, en Vercel y, en el CI, solo en los pasos que llaman a la API (el build y los tests end-to-end), no en `npm ci` ni en la descarga de Chromium.

Hay que quitarla de los tres sitios en cuanto se renueve el certificado.

## Vercel publica aunque falle el CI

Vercel está conectado al repositorio y publica en producción cada push a `main` por su cuenta, sin esperar al CI de GitHub Actions. Si un push rompe los tests, esa versión llega igualmente a producción. Lo mejoraría haciendo que solo publique si el CI pasa.

Cómo se haría: en Vercel, Settings → Build and Deployment → Deployment Checks, se añaden como obligatorios los dos trabajos del CI, y Vercel crea cada despliegue de producción pero no le asigna el dominio hasta que pasen.
