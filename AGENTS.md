
# AGENTS.md

## 1. Objetivo del proyecto

Desarrollar una landing page moderna, responsive, modular,
escalable y fácil de mantener utilizando Astro.

Priorizar el rendimiento, la accesibilidad, la organización
del código y la reutilización de componentes.

## 2. Stack tecnológico

- Astro: framework principal.
- TypeScript: lenguaje de desarrollo en modo estricto.
- Tailwind CSS v4: estilos y diseño responsive.
- GSAP: animaciones avanzadas.
- npm: gestor de dependencias.
- `@astrojs/check` y `typescript`: dependencias de desarrollo autorizadas
  para validar los tipos y los archivos de Astro.

No instalar dependencias adicionales sin autorización.
No incorporar React, Vue, Svelte u otros frameworks
sin aprobación previa.

## 3. Arquitectura

Utilizar Screaming Architecture orientada a funcionalidades
(feature-based architecture).

La estructura debe reflejar las funcionalidades del proyecto
y mantener una separación clara de responsabilidades.

Estructura de referencia:

src/
├── assets/
├── features/
│   ├── navbar/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── animations/
│   │   └── Navbar.astro
│   ├── hero/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── animations/
│   │   └── Hero.astro
│   └── footer/
│       └── Footer.astro
├── lib/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── constants/
│   └── animations/
├── layouts/
├── pages/
└── styles/

Esta estructura es orientativa.
No crear carpetas vacías ni archivos innecesarios.

## 4. Organización de funcionalidades

Cada funcionalidad debe contar con sus propios archivos
y mantener encapsulada su lógica.

- components/: componentes visuales.
- hooks/: lógica reutilizable cuando corresponda.
- services/: operaciones e integraciones externas.
- types/: interfaces y tipos de TypeScript.
- animations/: lógica de animaciones.
- utils/: funciones auxiliares.
- constants/: constantes propias de la funcionalidad.

Crear únicamente las carpetas que sean necesarias.

Evitar dependencias directas entre funcionalidades.
Evitar dependencias circulares.

No incorporar React únicamente para utilizar hooks.

## 5. Código compartido

Todo componente, función, servicio, tipo, constante o
animación compartida entre funcionalidades debe ubicarse
en src/lib/, dentro de la subcarpeta correspondiente.

No duplicar código existente.

No trasladar archivos a lib/ si solamente pertenecen
a una funcionalidad.

La carpeta lib/ no debe depender de features/.

## 6. Reglas de desarrollo

- Ningún archivo de código fuente puede superar 400 líneas,
  incluyendo comentarios y líneas en blanco.
- Dividir los archivos antes de superar este límite.
- Aplicar el principio de responsabilidad única.
- Priorizar componentes pequeños y reutilizables.
- Evitar código duplicado.
- Evitar soluciones innecesariamente complejas.
- Utilizar TypeScript en modo estricto.
- Evitar el uso de any.
- Eliminar código sin utilizar.
- Mantener una estructura consistente.
- Priorizar componentes nativos de Astro.
- Evitar JavaScript del cliente cuando no sea necesario.

El límite de líneas no aplica a archivos generados
automáticamente ni a dependencias externas.

## 7. Comentarios y documentación

Todos los archivos de código fuente deben incluir
un comentario inicial que describa su propósito.

Documentar las funciones, componentes y bloques de lógica
relevantes, explicando qué hacen y, cuando sea necesario,
por qué se implementaron de esa manera.

Los comentarios deben:

- Estar escritos en español.
- Ser claros, concisos y descriptivos.
- Mantenerse actualizados.
- Evitar explicaciones redundantes u obvias.

Utilizar JSDoc cuando corresponda.

Los nombres de variables, funciones, componentes y
archivos deben estar escritos en inglés.

## 8. Convenciones de nombres

- Carpetas: kebab-case.
- Componentes: PascalCase.
- Funciones y variables: camelCase.
- Hooks: camelCase con prefijo use cuando corresponda.
- Interfaces y tipos: PascalCase.
- Constantes globales: UPPER_SNAKE_CASE.

Ejemplos:

- Navbar.astro
- MobileMenu.astro
- useNavbar.ts
- navbar.types.ts
- navbar.service.ts
- navbar.animation.ts
- formatDate.ts

## 9. Estilos

Utilizar Tailwind CSS v4 como herramienta principal.

- Priorizar clases de utilidad de Tailwind.
- Utilizar CSS personalizado cuando esté justificado.
- Centralizar colores, tipografías y tokens de diseño.
- Evitar valores y estilos duplicados.
- Mantener consistencia visual entre funcionalidades.
- Aplicar una estrategia Mobile First.
- Adaptar el diseño a mobile, tablet y desktop.

No definir una identidad visual definitiva sin
las instrucciones correspondientes.

## 10. Animaciones

Utilizar GSAP para animaciones avanzadas.

- Priorizar CSS y Tailwind para transiciones simples.
- Separar las animaciones complejas de la presentación.
- Mantener las animaciones específicas en cada feature.
- Ubicar las animaciones compartidas en lib/animations/.
- Utilizar ScrollTrigger cuando sea necesario.
- Respetar prefers-reduced-motion.
- Liberar listeners y animaciones cuando corresponda.
- Evitar animaciones que afecten negativamente el rendimiento.

## 11. Páginas y layouts

La carpeta pages/ debe utilizarse para definir rutas
y componer funcionalidades.

No concentrar toda la lógica de una página en index.astro.

La carpeta layouts/ debe contener las estructuras
generales y reutilizables de las páginas.

## 12. Rendimiento, SEO y accesibilidad

- Priorizar la generación estática de Astro.
- Optimizar imágenes y recursos multimedia.
- Utilizar HTML semántico.
- Incorporar metadatos SEO.
- Mantener una jerarquía correcta de encabezados.
- Garantizar navegación mediante teclado.
- Utilizar textos alternativos en imágenes informativas.
- Evitar JavaScript innecesario.
- Prevenir desbordamientos horizontales.

## 13. Metodología de trabajo

Antes de implementar una tarea:

1. Analizar la estructura actual del proyecto.
2. Revisar las instrucciones de AGENTS.md.
3. Identificar los archivos involucrados.
4. Reutilizar los recursos existentes.
5. Solicitar autorización si es necesario modificar
   la arquitectura o instalar nuevas dependencias.

Durante la implementación:

- Respetar el alcance de la tarea solicitada.
- No modificar funcionalidades ajenas a la tarea.
- No eliminar archivos importantes sin autorización.
- No modificar AGENTS.md sin autorización.
- No realizar commits, pushes o deploys sin autorización.

Después de implementar:

- Ejecutar obligatoriamente `npm run check` y `npm run build`
  después de cada implementación.
- Corregir los errores detectados y volver a ejecutar ambas validaciones.
- Verificar el límite de 400 líneas por archivo.
- Revisar la organización del código.
- Informar los archivos creados o modificados.
- Informar los problemas encontrados y pendientes.

No implementar funcionalidades o decisiones visuales
que no hayan sido solicitadas.