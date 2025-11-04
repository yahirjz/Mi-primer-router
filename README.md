# Boilerplate de Single Page Application (SPA) con TypeScript y Parcel

Este proyecto es una implementación básica de una Aplicación de Página Única (SPA) utilizando TypeScript puro y Parcel como empaquetador. Demuestra un sistema de enrutamiento del lado del cliente, la creación de páginas como componentes y el uso de Web Components (Custom Elements) para elementos reutilizables.

## Cómo Empezar

Sigue estos pasos para instalar y ejecutar el proyecto en tu máquina local.

### Prerrequisitos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) y npm en tu sistema.

### Instalación

1.  Clona el repositorio o descarga el código fuente.
2.  Abre una terminal en el directorio raíz del proyecto.
3.  Instala las dependencias de desarrollo (en este caso, Parcel):
    ```bash
    npm install
    ```

### Ejecutar en Modo Desarrollo

Para iniciar el servidor de desarrollo con recarga automática (hot-reloading), ejecuta:

```bash
npm run dev
```

Parcel iniciará un servidor local (generalmente en `http://localhost:1234`) y abrirá la aplicación en tu navegador.

### Compilar para Producción

Para generar una versión optimizada y minificada de tu aplicación lista para desplegar, ejecuta:

```bash
npm run build
```

Los archivos compilados se guardarán en el directorio `dist/`.

---

## Estructura del Proyecto

```
paginas-y-componentes/
├── src/
│   ├── components/
│   │   └── parrafo-componenet/
│   │       └── index.ts      # Define un Web Component reutilizable
│   ├── pages/
│   │   ├── page-a/
│   │   │   └── index.ts      # Lógica y vista de la Página A
│   │   └── page-b/
│   │       └── index.ts      # Lógica y vista de la Página B
│   ├── index.html            # Punto de entrada HTML
│   ├── index.ts              # Script principal que inicializa la app
│   └── router.ts             # Lógica del enrutador
├── package.json              # Dependencias y scripts del proyecto
└── README.md                 # Este archivo
```

## Cómo Funciona

El flujo de la aplicación se puede resumir en los siguientes pasos:

### 1. Punto de Entrada (`index.html` y `index.ts`)

-   **`index.html`**: Es el único archivo HTML de la aplicación. Contiene un `div` con la clase `.root`, que actúa como el contenedor principal donde se renderizarán todas las páginas. Al final del `<body>`, carga el script `index.ts`.
-   **`index.ts`**: Este script es el punto de partida de la lógica. Su única responsabilidad es encontrar el `div.root` en el DOM y llamar a `initRouter()`, pasándole ese elemento como contenedor.

### 2. El Enrutador (`router.ts`)

Este es el cerebro de la SPA. Se encarga de decidir qué contenido mostrar basándose en la URL del navegador, sin necesidad de recargar la página.

-   **`routes`**: Un array que define las rutas de la aplicación. Cada objeto de ruta contiene:
    -   `path`: Una Expresión Regular (RegExp) que se compara con la URL actual (ej: `/\/a/`).
    -   `component`: Una función (ej: `initPageA`) que, al ser ejecutada, devuelve un `HTMLElement` que representa la página.

-   **`initRouter(container)`**: La función principal que se exporta. Recibe el `div.root` como `container`. Dentro de ella se definen dos funciones clave:
    -   **`handleRoute(route)`**: Compara la ruta actual con las definidas en el array `routes`. Si encuentra una coincidencia, ejecuta la función `component` asociada, limpia el `container` de cualquier contenido anterior y le añade el nuevo elemento de la página.
    -   **`goTo(path)`**: Permite la navegación programática. Utiliza `history.pushState()` para cambiar la URL en la barra del navegador sin recargar la página y luego llama a `handleRoute()` para renderizar la vista correspondiente.

-   **Inicialización**: Al final de `initRouter`, se realizan dos acciones cruciales:
    1.  `handleRoute(location.pathname)`: Se llama inmediatamente para que la aplicación muestre la página correcta correspondiente a la URL con la que se cargó inicialmente.
    2.  `window.addEventListener("popstate", ...)`: Se añade un listener para el evento `popstate`, que se dispara cuando el usuario utiliza los botones de "atrás" o "adelante" del navegador. Esto asegura que la aplicación reaccione a estos cambios y renderice la página correcta.

### 3. Páginas (`src/pages`)

Cada subdirectorio dentro de `pages` representa una página de la aplicación.

-   El archivo `index.ts` de cada página (ej: `pages/page-a/index.ts`) exporta una función (ej: `initPageA`).
-   Esta función recibe un objeto de parámetros (en este caso, `{ goTo }`) del enrutador.
-   Su trabajo es crear y configurar un `HTMLElement` (generalmente un `div`) con el contenido y la lógica de esa página. Por ejemplo, puede añadir `event listeners` que usen la función `goTo` para navegar a otras páginas.
-   Finalmente, devuelve el elemento HTML creado para que el enrutador lo inserte en el DOM.

### 4. Componentes Reutilizables (`src/components`)

Esta carpeta contiene **Web Components** (o Custom Elements), que son elementos HTML personalizados y reutilizables con su propia lógica y estilos encapsulados.

-   El archivo `components/parrafo-componenet/index.ts` define un componente llamado `<mi-parrafo>`.
-   Utiliza `customElements.define("mi-parrafo", Parrafo)` para registrar el nuevo elemento en el navegador.
-   La clase `Parrafo` extiende `HTMLElement` y utiliza el **Shadow DOM** para encapsular su estructura interna (`<p>Hola a todos</p>`), protegiéndola de estilos globales y evitando que sus estilos afecten al resto de la página.
-   Para usar este componente, primero se debe llamar a su función de inicialización (`initParrafo()`) y luego se puede usar la etiqueta `<mi-parrafo></mi-parrafo>` en el `innerHTML` de cualquier página.