# Decisiones

Decisiones del proyecto que no se deducen del código. El alcance y las reglas están en [AGENTS.md](../AGENTS.md).

## La altura no sale en la interfaz

La API devuelve la altura de cada producto (`heightInCm`), pero los diseños del detalle no la muestran, así que seguimos el diseño. El campo sigue en el modelo `Product` para que coincida con la API.

## «Elecho» se muestra como viene de la API

La API llama «Elecho» al helecho (_Pteridium Aquilinum_), y el diseño del listado lo escribe «Helecho». Mostramos los datos tal como vienen, sin corregirlos en la web. Por eso una búsqueda de «helecho» no lo encuentra, y sí «elecho» o «pteridium».

## Precios con el formato del diseño

Los diseños muestran los precios como «€4.95», no con el formato español «4,95 €». `formatPrice` sigue el diseño.
