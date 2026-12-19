# DESIGN.md — Rediseño de Podología Integral

## 1. Alcance

La landing comprende Navbar, Hero, Servicios, Sobre mí, Resultados y experiencias, Contacto y ubicación y Footer. La dirección visual reemplaza la estética Japandi mediterránea anterior. Mantener AGENTS.md, Astro, TypeScript estricto, Tailwind CSS v4, GSAP y la arquitectura orientada a funcionalidades. No desarrollar otras secciones ni instalar dependencias sin autorización.

Referencias aprobadas:
- `reference/navbar-hero-v2-reference.png`: composición y estética del nuevo Hero.
- `reference/logo-option-3-reference.png`: monograma seleccionado (opción 3).
- `reference/services-reference.webp`: proporciones, distribución y estados de las tarjetas de Servicios a partir de Practice de Letters.
- `reference/about-reference.png`: superposición del monograma, el panel y la tarjeta de presentación.
- `reference/testimonials-reference.png`: composición de escritorio del comparador, la recomendación y el selector de tratamientos.
- `reference/results-mobile.png`: composición mobile con comparador dominante, tarjeta de tratamiento superpuesta, testimonio, indicadores y créditos.
- Inspiración inicial: https://letters.app/.

Las imágenes de referencia son guías visuales, no fondos completos para publicar ni sustitutos de HTML. La preview es un concepto estático; los valores y tiempos indicados abajo son propuestas de implementación ajustables.

## 2. Dirección visual

Minimalismo contemporáneo y atmosférico, con una identidad profesional, fresca e inmersiva. Fondo azul cielo con profundidad, fotografía editorial de pies en movimiento y líneas blancas fluidas que evocan el trazo del logo. Evitar estética de software genérico, marcos arqueados, ornamentos botánicos, tonos arena dominantes y tipografías serif del diseño previo.

## 3. Paleta y tipografía

Centralizar tokens en `src/styles/global.css` con `@theme` de Tailwind CSS v4. Paleta aproximada de la preview:

| Token | Color | Uso |
|---|---|---|
| sky-deep | #376785 | Azul profundo, fondo superior izquierdo |
| sky-mid | #76A5BE | Degradado ambiental |
| sky-light | #C8DCE8 | Fondo inferior y transiciones |
| accent | #C6E6F6 | Énfasis visual |
| ink | #0B1724 | CTA principal |
| white | #FFFFFF | Títulos, líneas y controles claros |

Ajustar el degradado y los colores de texto para WCAG AA. Evitar texto blanco sobre áreas demasiado claras.

Usar sans serif contemporánea, limpia y de formas suaves; probar Manrope o system-ui si no hay una fuente local adecuada. Título de peso 600–700, interletrado ligeramente cerrado; destacar «tus pies» en cursiva sans serif. La fuente es una propuesta, no una identificación exacta de la preview. Preferir WOFF2 locales con licencia adecuada; no agregar dependencias de fuentes sin autorización.

## 4. Navbar

- Integrado al fondo azul del Hero, sin barra opaca ni separadores horizontales fuertes.
- Identidad a la izquierda: logo circular negro de la opción 3, trazo blanco de monograma con silueta de pie, nombre provisional Podología Integral.
- El logo mide aproximadamente 60 px en escritorio y 48 px en tablet y mobile. El separador vertical y la separación junto al título se ajustan a esa escala. El nombre se ajusta entre 17 y 18 px en la barra móvil y conserva el mismo tamaño con el menú abierto o cerrado.
- La barra centra verticalmente sus elementos y mide aproximadamente 88 px en escritorio, 72 px en tablet y 68 px en mobile, con 14, 12 y 10 px de padding por lado, respectivamente. El estado integrado y el estado con glassmorphism comparten esas dimensiones.
- Navegación centrada en desktop y CTA blanco redondeado a la derecha, con texto oscuro.
- El Navbar y el contenido del Hero comparten el ancho máximo de 104 rem y un margen horizontal que sigue el borde izquierdo de la primera tarjeta de Servicios.
- En mobile se conserva la barra original, con el logo y el nombre a la izquierda, el ícono de menú a la derecha y el ocultamiento al bajar. El control abre un panel del ancho completo y de `100dvh`, con un degradado opaco de azul a celeste inspirado en el Hero. Un reflejo suave aclara la parte inferior sin perder contraste con los enlaces blancos. La parte de la landing que el panel todavía no cubre conserva su apariencia durante el recorrido.
- La misma barra permanece en su posición al abrir el diálogo y el ícono hamburguesa cambia por la X. Los enlaces a Inicio, Servicios, Sobre mí, Resultados y Contacto se centran en el panel con tipografía ligera y separación amplia. Una línea celeste luminosa identifica la sección activa. Al pie, «Reservá tu turno» reutiliza la variante principal del Hero y queda centrado debajo de una línea divisoria celeste. El área debajo de la barra puede desplazarse en pantallas de poca altura y conserva los márgenes seguros.
- Con el diálogo abierto, el foco queda dentro del panel, la landing permanece bloqueada y el ocultamiento automático de la barra se pausa. El cierre y Escape devuelven el foco al control de apertura. Al elegir una sección, primero se cierra el panel y después el ancla nativa desplaza la página hasta su destino.
- En el inicio, la barra permanece visible y conserva su apariencia integrada con el Hero. Fuera del inicio, se oculta al bajar y reaparece al subir con una capa celeste translúcida, desenfoque del fondo, borde inferior sutil y texto oscuro. Se requiere un desplazamiento de 12 px en una dirección para cambiar su visibilidad.
- La barra visible se oculta después de tres segundos sin interacción o scroll ascendente. El cursor encima, el foco dentro y el menú mobile abierto mantienen la barra visible. Cuando se oculta, sus controles salen del orden de tabulación y una entrada de teclado permite volver a mostrarla.
- Al elegir un enlace, la barra permanece visible con glassmorphism mientras el ancla nativa desplaza la página. La detección de dirección se pausa durante el recorrido.
- Desde 64 rem, las anclas de Servicios, Resultados y experiencias y Contacto y ubicación ajustan el punto de llegada para que el texto entre detrás de la barra de altura fija. En la sección seleccionada, el detalle superior se desplaza dentro de su propio espacio cuando el borde de la ventana lo recortaría. Al ocultarse el Navbar, el título queda a la vista en el mismo punto del desplazamiento. Sobre mí conserva su ajuste de ancla para ventanas bajas.
- Al terminar el desplazamiento, la barra espera tres segundos antes de ocultarse con GSAP sin mover la sección. Elegir otro enlace cancela la espera anterior. El cursor encima, el foco dentro y el menú mobile abierto aplazan el ocultamiento. Al llegar a «Inicio», la barra vuelve a integrarse al Hero y permanece visible.
- La navegación actualiza el enlace activo en escritorio y mobile. Si JavaScript está desactivado, el panel puede abrirse y cerrarse con los controles nativos de popover en los navegadores compatibles. Con la barra oculta, la entrada de teclado permite recuperar la navegación.
- El logo, el texto alternativo, el título, los enlaces y el texto de reserva se editan en `src/features/navbar/data/navbar.data.ts`. El destino de reserva se comparte mediante `bookingUrl` en `src/lib/constants/contact-details.ts`. Mientras esté pendiente, el botón permanece deshabilitado.

## 5. Hero

- Composición de pantalla completa: texto alineado a la izquierda, fotografía protagonista a la derecha integrada al fondo (sin marco arqueado).
- El subtítulo, el título, la descripción y los botones comienzan en el mismo eje que el logo del Navbar y la primera tarjeta de Servicios.
- En mobile, el título, el subtítulo superior y la descripción escalan con `clamp()`. El título tiene mayor presencia y mantiene «tus pies» en una misma línea al ajustar los saltos.
- Imagen editorial vertical de pies descalzos caminando, pantalón claro, iluminación natural y ambiente limpio. Mantener el pie principal visible y el texto libre de interferencias.
- En mobile, la fotografía se extiende hacia arriba con una máscara de transparencia progresiva y una capa de color del Hero. El apoyo del pie principal se mantiene junto a la base y el recorte de la cinta acompaña el encuadre.
- Fondo con gradiente azul profundo a celeste. Una sola cinta SVG translúcida gira sobre su eje cerca del primer tercio del recorrido. Sus bordes se cruzan en el punto más estrecho y recuperan separación hacia la fotografía. Dos degradados distinguen las caras de la misma cinta.
- El borde blanco azulado y su halo celeste siguen un trazado continuo. La línea ilumina el borde inferior antes de la torsión y el superior después de ella. La cinta recorre todo el ancho del Hero y una máscara alineada a la fotografía la oculta detrás de los pies.
- Un único h1, botones con estados de foco y contraste suficiente.

### Contenido provisional

- Identidad: Podología Integral.
- Etiqueta: Atención podológica profesional.
- Título: El bienestar comienza por tus pies.
- Descripción: Cuidamos la salud de tus pies para acompañarte en cada paso.
- CTA principal: Reservá tu turno.
- CTA secundario: «Conocé más» enlaza al comienzo de Servicios mediante `#servicios`.
- Editar el subtítulo, el título y su fragmento en cursiva, la descripción y los textos de ambos botones en `src/features/hero/data/hero.data.ts`. El destino secundario se configura allí y el destino de reserva se toma de `bookingUrl` en `src/lib/constants/contact-details.ts`.
- Navegación en desktop: Inicio, Servicios, Sobre mí, Resultados y Contacto. «Resultados» enlaza a `#resultados`.

Los textos, nombre y destinos siguen siendo provisionales. La fotografía y el logo vectorial definitivos son recursos pendientes. Si aún no están disponibles, usar marcadores temporales; no recortar la preview completa como fondo ni presentar una imagen generada como fotografía real de la profesional.

## 6. Animaciones

Usar GSAP para una entrada coordinada, sin bloquear la lectura:

1. Navbar: aparición y ocultamiento de la barra por desplazamiento y opacidad con GSAP, aproximadamente 350 ms. El panel móvil se desliza debajo de la barra fija con `translateX(100%)` a `translateX(0)` en 400 ms. Los enlaces aparecen de forma escalonada con un ascenso breve durante el deslizamiento. El cierre invierte el recorrido. Con movimiento reducido, la visibilidad cambia de inmediato y las anclas se desplazan sin animación.
2. Título, descripción y CTA: desplazamiento vertical corto (12–20 px) y opacidad, con stagger moderado.
3. Fotografía: entrada mediante opacidad y desplazamiento leve o revelado, 0.8–1.1 s.
4. Cinta del Hero: GSAP deforma las curvas en ciclos continuos de 15 segundos. El punto de torsión se desplaza levemente en horizontal y las dos caras y el borde comparten sus coordenadas. La máscara de los pies permanece fija. El ciclo se pausa fuera del viewport y se reanuda desde la misma fase. Con movimiento reducido o sin JavaScript se muestra el trazado estático aprobado.

El logo del Navbar permanece reconocible y visible. Respetar prefers-reduced-motion y mostrar el estado final sin animación cuando corresponda. Garantizar contenido visible sin JavaScript, evitar layout shifts y limpiar timelines/listeners cuando sea necesario.

## 7. Responsive

Mobile First. Desktop: distribución asimétrica de texto y foto, con Navbar integrado. Tablet: reducir escala y ajustar el encuadre. Mobile: apilar texto y fotografía, mantener CTA visible, reducir la altura de las ondas en la base y conservar el menú solo con ícono. Usar min-height basada en svh cuando sea útil, permitir crecimiento natural y no recortar contenido para forzar una pantalla completa.

Probar 320, 375, 768, 1024, 1440 y 1920 px. Evitar scroll horizontal. Mantener áreas táctiles de al menos 44 px cuando sea posible.

## 8. Organización técnica

Los iconos funcionales se renderizan como SVG de Font Awesome Free mediante `src/lib/components/FontAwesomeIcon.astro`. Cada componente importa solo los trazados que usa. Los calendarios de reserva usan Regular, los demás controles usan Solid, y WhatsApp, Instagram y las indicaciones de Google usan Brands. Los logos, monogramas y trazados decorativos de la landing mantienen sus recursos propios. Los iconos de Font Awesome Free son de Fonticons, Inc. y se distribuyen bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- `src/features/navbar/Navbar.astro` y sus componentes propios.
- `src/features/hero/Hero.astro`, componentes de fondo, fotografía y línea SVG cuando corresponda.
- `src/features/hero/animations/` para GSAP específico.
- `src/lib/` para recursos y lógica realmente compartidos.
- `src/pages/index.astro` compone las funcionalidades con BaseLayout.

Mantener comentarios en español, responsabilidad única y máximo 400 líneas por archivo fuente. No crear carpetas vacías. Optimizar imágenes con Astro, reservar dimensiones y evitar lazy loading de la imagen principal si es el LCP.

## 9. Criterios de aceptación

- Mantener el diseño de Navbar y Hero al incorporar Servicios.
- Composición fiel a la preview, no una captura rasterizada de la página.
- Logo opción 3 conservado; vectorizar y revisar su fidelidad antes de usarlo como recurso final.
- Ondas suaves y accesibles, con la línea luminosa sincronizada con su borde.
- Responsive, contraste, foco, navegación por teclado, sin desbordamientos.
- Ejecutar `npm run check` y `npm run build`; informar resultados, archivos modificados y pendientes.
- No hacer commits, pushes ni deploys sin autorización.

## 10. Servicios

- Sección blanca después del Hero. El título «Servicios» comparte la tipografía, el centrado, el acento azul en cursiva y la línea celeste de «Resultados y experiencias». Desde 48 rem de ancho, la sección tiene 16 px de padding superior y el título deja un margen inferior de 20 px, que sube a 32 px en escritorio.
- En mobile, el título conserva su posición en el borde superior de la sección y su opacidad es independiente de la visibilidad de la barra. La sección mantiene un mínimo de `100svh` y el carrusel ocupa la altura disponible debajo del título.
- El carrusel mantiene los cuatro servicios configurados. El título de la sección y los servicios se editan en `src/features/services/data/services.data.ts`. Cada servicio tiene un identificador, orden, título, descripción y un recurso visual opcional con texto alternativo.
- Según `reference/service-card-minimalist.png`, las tarjetas tienen fondo blanco, radio de 32 px, borde gris azulado y sombra suave. En la fila de escritorio, la ilustración ocupa aproximadamente un 56 % de la altura base. Debajo, el título y la descripción comparten el eje izquierdo. En mobile, la ilustración usa el espacio libre y las tipografías y el padding escalan con el viewport. En pantallas de poca altura, la sección crece para mostrar el texto completo.
- El círculo celeste queda detrás del recurso visual y también funciona como marcador para las tarjetas sin imagen. El PNG transparente de «Patologías dérmicas de los pies» sobresale del círculo y conserva el desvanecimiento del tobillo y la sombra bajo el pie. El área admite SVG, PNG y WebP estático o animado.
- La primera tarjeta se presenta activa desde el HTML. La selección muestra el degradado azul y el texto blanco. La parte inferior del degradado se atenúa para mantener el contraste y el círculo celeste gana transparencia. Las tarjetas inactivas conservan el diseño blanco y el texto oscuro.
- En escritorio, las tarjetas comparten su centro vertical y la selección amplía la tarjeta activa un 10 % en ancho y altura base. El conjunto se centra cuando todas caben. Si la fila excede el ancho disponible, el desplazamiento horizontal queda dentro del carrusel.
- Por debajo de 48 rem, el carrusel muestra una tarjeta centrada entre los márgenes de la landing. Todas las tarjetas conservan sus dimensiones al cambiar la selección. Al deslizar horizontalmente, el desplazamiento nativo y el encaje CSS centran la tarjeta al terminar el gesto. Se activa automáticamente la tarjeta más cercana al centro y las tarjetas vecinas quedan fuera del área visible al detenerse.
- Al mover el cursor sobre una tarjeta en escritorio, esta se activa y la anterior recupera su estado original. Al salir de la sección, la última tarjeta activa conserva la selección. GSAP mantiene la transición suave y el desplazamiento de la fila durante la expansión no cambia la selección bajo un cursor inmóvil.
- Desde 48 rem, el toque y el desplazamiento horizontal también actualizan la selección. Con teclado, Enter o Espacio activan la tarjeta enfocada y las flechas, Inicio y Fin permiten cambiar de tarjeta. Los controles circulares aparecen a media altura cuando desborda la fila y se deshabilitan en el extremo correspondiente.
- En mobile, el carrusel queda libre de controles visibles y sigue admitiendo las teclas de dirección, Inicio y Fin cuando tiene el foco. GSAP anima el color, el borde y la sombra de la tarjeta activa. En escritorio anima también las dimensiones y sincroniza la posición de la fila en aproximadamente 500 ms. Con movimiento reducido los cambios son inmediatos. Sin JavaScript el contenido sigue disponible mediante desplazamiento nativo.
- La funcionalidad vive en `src/features/services/`, con componentes de Astro, datos, tipos, lógica del carrusel y animación en sus archivos correspondientes.

## 11. Partículas ambientales

- El Hero mantiene una capa continua de 80 partículas blancas detrás del contenido. Los puntos de 1 a 4 px se distribuyen por toda la capa desde el inicio y ascienden lentamente con variaciones de velocidad, deriva lateral, opacidad y desenfoque. El brillo y la atenuación en los bordes siguen siendo sutiles.
- El menú móvil reutiliza la variante del Hero detrás de los enlaces y del botón de reserva. La capa permanece montada y conserva su fase de movimiento entre aperturas y cierres.
- La tarjeta seleccionada de Servicios usa 38 partículas del mismo componente, recortadas a su borde redondeado. Al cambiar de selección, la animación se detiene en la tarjeta anterior y sus partículas se desvanecen mientras se activa la capa de la nueva.
- El componente compartido vive en `src/lib/components/AmbientParticles.astro` y su animación GSAP en `src/lib/animations/`. Las capas quedan fuera del árbol de accesibilidad y del área de interacción. Con `prefers-reduced-motion` se ocultan y se liberan sus animaciones.

## 12. Sobre mí

- Sección blanca después de Servicios, con círculos decorativos grandes y tenues detrás del panel. El panel gris azulado translúcido ocupa aproximadamente el 90 % del ancho en escritorio y combina bordes redondeados, reflejos sutiles y sombras suaves.
- El monograma cromado se centra entre Servicios y Sobre mí. Su tramo superior aprovecha el espacio después del carrusel y su tramo inferior cruza el borde del panel para conservar el efecto de apoyo.
- La tarjeta blanca y su imagen circular superpuesta se centran en el panel. El título, la presentación, el nombre, la especialidad y la foto con su texto alternativo se editan en `src/features/about/data/about.data.ts`. La tarjeta muestra el monograma circular compartido mientras no se configure una fotografía.
- El panel usa el espacio que necesita el contenido y el ancla lo acerca al comienzo de la ventana. En mobile, la tarjeta crece con el texto y la sección mantiene un mínimo de `100svh`. GSAP y ScrollTrigger vinculan el descenso del monograma y del panel al acercamiento a la sección. La tarjeta y el avatar aparecen en secuencia. La composición final es visible con movimiento reducido y sin JavaScript.
- La composición mantiene sus superposiciones en mobile, tablet y escritorio. La sección se compone en `src/features/about/`, con componentes, datos y animación propios.

## 13. Resultados y experiencias

- La sección se ubica entre Sobre mí y Contacto y ubicación. Comparte la tipografía y los márgenes de la landing. El fondo blanco tiene matices celestes estáticos y el encabezado centrado destaca «experiencias» en cursiva azul.
- En escritorio, la sección ocupa al menos `100svh`. El comparador y la recomendación comparten la altura disponible entre el encabezado y las tarjetas inferiores, con proporciones cercanas a dos tercios y un tercio. Los márgenes verticales y las miniaturas se ajustan en pantallas bajas. La sección puede crecer si el contenido necesita más espacio. Sus bordes exteriores y los de la fila de tratamientos comparten los márgenes del carrusel de Servicios. En tablet y mobile, el comparador aparece primero y la recomendación debajo.
- Por debajo de 48 rem, el encabezado empieza en el borde superior de la sección. La visibilidad del Navbar no altera su posición en el flujo ni su opacidad.
- En mobile, el encabezado queda fuera de las tarjetas y la sección mantiene un mínimo de `100svh`. El comparador toma el espacio libre y domina la composición de `reference/results-mobile.png`. Dentro del marco, un recuadro azul oscuro identifica el tratamiento. La leyenda de fotos provisionales queda justo encima. Los tamaños y las separaciones escalan con la altura disponible mediante `clamp()`. En pantallas muy bajas o con textos largos, la sección puede crecer para mantener toda la información visible.
- Debajo se ubica el testimonio compacto, con avatar o iniciales, nombre, estrellas, posición y comentario. La identificación del testimonio ficticio queda al pie de la tarjeta. Los indicadores seleccionables y el texto «Deslizá para conocer otros tratamientos» siguen al testimonio. Las fuentes y licencias de todas las fotos se consultan en «Créditos de las fotografías», un desplegable accesible entre esta sección y Contacto.
- El comparador usa un encuadre compartido, etiquetas fijas y un tirador circular. Se puede ajustar con mouse, toque y teclado. En mobile, un deslizamiento horizontal que empieza fuera del comparador avanza o retrocede un caso. Los indicadores también se activan por toque o teclado. El gesto vertical conserva el desplazamiento de la página.
- Desde 48 rem, el selector conserva las tarjetas de tratamiento, el desplazamiento horizontal de la fila y la marca de selección. Pasar el cursor por una miniatura selecciona el caso. Con toque y teclado se usan los botones de cada tarjeta.
- Cambiar de caso actualiza las fotos, el nombre del tratamiento y el testimonio. El comparador se centra al 50 % y volver a activar el caso actual conserva su posición. GSAP anima la entrada y el cambio de caso, con un desplazamiento suave en la dirección elegida en mobile. Con movimiento reducido las actualizaciones son inmediatas. El primer caso y las atribuciones de todas las fotos están disponibles sin JavaScript.
- Editar el encabezado, el orden de los casos, los textos, las imágenes con sus alternativas, el perfil, el comentario y las estrellas en `src/features/testimonials/data/testimonials.data.ts`. Los marcadores gráficos se identifican como imágenes provisionales. La valoración, el paciente y el testimonio muestran su estado pendiente hasta completar los datos.

## 14. Contacto y ubicación

- La sección precede al Footer y presenta el título «Contacto y ubicación» y un texto breve por encima del mapa. Usa el encabezado centrado de «Resultados y experiencias», con una línea celeste y «ubicación» en cursiva azul. En mobile, el encabezado y el mapa conservan sus posiciones al cambiar la visibilidad del Navbar.
- El mapa usa blancos, grises y celestes desaturados. En escritorio mide entre 550 y 650 px de alto con bordes redondeados de 32 px. En mobile, el encabezado y el mapa ocupan una altura mínima de `100svh`. La composición sigue `reference/contact-mobile.png`, con el mapa de borde a borde por debajo del encabezado. En pantallas bajas la sección puede crecer para mantener los controles utilizables.
- MapLibre GL JS carga de forma diferida con el estilo Positron de OpenFreeMap, nombres reales de calles y atribuciones visibles. Los gestos cooperativos permiten desplazar la página y los controles de zoom funcionan con teclado. Si falla el mapa, la dirección y las indicaciones siguen disponibles.
- El logo circular negro marca General Paz 164, Avellaneda (1870). Se usa el punto de Georef, contrastado con Nominatim el 10 de diciembre de 2026. El marcador abre el nombre de la profesional, la dirección y los enlaces en colectivo, en auto y a pie. En escritorio y tablet, el encuadre deja libre el marcador a la derecha de la tarjeta, que flota arriba a la izquierda con márgenes iguales. En mobile, el marcador se centra y la tarjeta con la dirección y la reserva se superpone al pie del mapa.
- Las 33 paradas iniciales proceden de OpenStreetMap y están dentro de 500 metros en línea recta del punto de Georef. Las ventanas muestran etiquetas con el número de línea y el ramal cuando consta en la fuente, junto con el enlace a pie desde cada parada. Al seleccionar otro marcador o pulsar sobre el mapa, se cierra la ventana anterior.
- El selector se ubica arriba a la derecha junto al zoom en escritorio. En mobile, forma una barra horizontal en la parte superior, con el zoom por debajo sobre el lateral derecho. El botón circular de ayuda queda arriba de la tarjeta sobre el mismo lateral. Los botones se generan a partir de las paradas y se desplazan horizontalmente. La vista inicial muestra el consultorio. Al elegir una línea aparecen sus paradas y, si se vuelve a elegir la misma línea, se ocultan.
- La tarjeta flotante presenta la dirección en dos niveles y un botón de reserva de ancho completo. En escritorio incluye el icono de ubicación, el calendario y una línea separadora. `src/features/contact/data/contact.data.ts` concentra dirección, coordenadas, configuración del mapa y textos, y reutiliza el enlace de reserva de `src/lib/constants/contact-details.ts`. `src/features/contact/data/transport-stops.data.ts` conserva los identificadores de paradas y recorridos de origen.
- En escritorio, el contenedor del mapa tiene un degradado celeste difuminado y una sombra ambiental. La cartografía conserva las etiquetas y aplica matices celestes a zonas seleccionadas de Positron. El marcador negro lleva un halo de pulsación suave que queda estático con movimiento reducido. En escritorio, la leyenda «Explorá cómo llegar» aparece abajo a la izquierda. El botón de ayuda de mobile indica que hay que elegir una línea para ver sus paradas. La atribución queda abajo a la derecha.
- Las ventanas del consultorio y de las paradas tienen fondo blanco, bordes de 20 px, iconos celestes y una entrada breve que se desactiva con movimiento reducido. Su contenido se puede desplazar cuando supera el alto disponible. En mobile, las ventanas quedan en el área libre entre el zoom superior y la ayuda y la tarjeta inferiores. El mapa ajusta el encuadre sin cambiar el zoom. Los enlaces a Google Maps y OpenStreetMap se abren en otra pestaña.
- GSAP y ScrollTrigger revelan el encabezado, el mapa y la tarjeta al entrar en pantalla. Con movimiento reducido o sin JavaScript, los datos de contacto y los enlaces de indicaciones permanecen visibles.

## 15. Footer

- Cierre atmosférico con una transición de blanco a celeste que comienza dentro del Footer. Degradados azules profundos, ondas translúcidas y reflejos suaves acompañan el texto blanco. Sin partículas ambientales.
- Los bloques se alinean con los márgenes de Servicios y se superponen al monograma celeste. En mobile, el trazo completo queda a la derecha con un margen de seguridad de 12 px, opacidad del 35 % y un desvanecido en la zona inferior. Desde 48 rem, queda centrado con su escala de escritorio y una opacidad del 60 % en tablet. Desde 64 rem, el monograma y su resplandor comparten una opacidad uniforme del 25 %.
- El logo, el monograma, la identidad, la reserva, las columnas, la ubicación y el subfooter se configuran en `src/features/footer/data/footer.data.ts`. El logo circular y el CTA reutilizan componentes compartidos. `src/lib/constants/contact-details.ts` reúne la dirección del consultorio, el número internacional de WhatsApp, el mensaje inicial opcional, la URL de Instagram y el enlace de reserva. Los enlaces sociales configurados abren una pestaña nueva. WhatsApp puede derivar a su aplicación según el dispositivo.
- Por debajo de 48 rem, la composición sigue `reference/footer-mobile.png`. El logo mide 42 px y el nombre usa 18 px. El botón de reserva tiene una altura mínima de 50 px, texto de 17 px y 28 px de relleno horizontal. Se ubica 16 px debajo de la identidad y 24 px antes de Contacto. Los títulos de Contacto y Ubicación usan 22 px. Hay 16 px entre el título de Contacto y los iconos y 28 px entre estos y Ubicación. El mensaje principal se muestra a partir de 48 rem.
- La dirección mobile queda 12 px debajo de Ubicación y 32 px por encima del separador del subfooter. Enlaza a Contacto y muestra el icono `faLocationDot` junto a dos líneas a 17 px, alineadas a la izquierda. «General Paz 164» se destaca en negrita y «Avellaneda, Buenos Aires» queda debajo. La altura del Footer sigue el flujo del contenido.
- En mobile y en escritorio desde 64 rem, WhatsApp e Instagram comparten una fila de círculos transparentes de 48 px con borde fino e iconos de Font Awesome Brands. En mobile, los iconos interiores miden 22 px y los círculos tienen 14 px de separación. En escritorio, la fila queda 16 px debajo de Contacto, con 16 px entre círculos y 28 px antes de Ubicación. Los enlaces tienen nombres accesibles. Al pasar el cursor o tocar un enlace configurado, el círculo crece a una escala de 1,1 y cambia el fondo, el borde y el icono en 250 ms. El foco de teclado resalta el círculo y la escala se suprime con movimiento reducido. Los iconos con URL pendiente se muestran sin enlace.
- Desde 64 rem, el Footer mantiene tres columnas alineadas con los márgenes de la landing. La identidad usa 20 px para el nombre, 32 px para el mensaje principal y 18 px para el botón de reserva. Los títulos de Navegación, Contacto y Ubicación usan 22 px. Los enlaces de navegación y la dirección usan 18 px. El orden en escritorio es Inicio, Servicios, Sobre mí, Resultados y Contacto, con las anclas existentes. El bloque de Ubicación es el mismo de mobile y deja 12 px entre el título y la dirección.
- En mobile, un separador celeste precede al subfooter de 14 px alineado a la izquierda. El copyright con año dinámico aparece primero y el crédito de Undevcode debajo. En tablet, las columnas quedan debajo de la identidad. El copyright queda a la izquierda y el crédito centrado desde tablet. En escritorio, el subfooter usa 15 px.
- Al pasar el cursor sobre el corazón, su contorno y relleno pasan a blanco en 250 ms. El nombre de Undevcode cambia a celeste luminoso de forma independiente al pasar el cursor sobre su enlace o enfocarlo con el teclado. Su URL se configura en los datos.
- GSAP y ScrollTrigger aplican entradas escalonadas, una entrada suave del monograma y un movimiento breve de las ondas. Con movimiento reducido o sin JavaScript, el contenido permanece visible.
