// Importamos las funciones que inicializan cada página.
// Cada una de estas funciones devuelve un elemento HTML que representa la página.
import { initPageA } from "./pages/page-a";
import { initPageB } from "./pages/page-b";

// Definimos las rutas de nuestra aplicación.
// Es un array de objetos, donde cada objeto tiene:
// - path: una expresión regular (RegExp) que coincide con una parte de la URL.
// - component: la función que se debe ejecutar para crear y devolver la página.
const routes = [
    {
        path: /\/a/, // Coincide con cualquier URL que contenga "/a"
        component: initPageA, // Si coincide, se usará initPageA
    },
    {
        path: /\/b/, // Coincide con cualquier URL que contenga "/b"
        component: initPageB, // Si coincide, se usará initPageB
    }
]

// La función principal del enrutador. Recibe el elemento contenedor (el div.root).
export function initRouter(container: Element){
    // Esta función interna nos permite navegar a otras páginas programáticamente.
    function goTo(path){
        // history.pushState() cambia la URL en la barra del navegador sin recargar la página.
        // El primer parámetro es un objeto de estado, el segundo es un título (ignorado por navegadores modernos), y el tercero es la nueva ruta.
        history.pushState({}, " ", path);
        // Después de cambiar la URL, llamamos a handleRoute para que muestre la página correcta.
        handleRoute(path);
    }
    
    // Esta función se encarga de encontrar la página correcta para una ruta y mostrarla.
    function handleRoute(route){
        console.log("El handleRoute recibió una nueva ruta", route);

        // Recorremos el array de rutas que definimos arriba.
        for(const r of routes){
            // test() es un método de las expresiones regulares que comprueba si la ruta (ej: "/a") coincide con el 'path' de la ruta actual del bucle.
            if(r.path.test(route)){
                // Si hay coincidencia, llamamos a la función 'component' asociada (ej: initPageA).
                // Le pasamos un objeto con la función 'goTo' para que la página pueda navegar a otros lugares.
                const el = r.component({goTo: goTo});
              
                // Antes de añadir la nueva página, limpiamos el contenedor.
                // Si ya hay un elemento hijo (la página anterior), lo eliminamos.
                if(container.firstChild){
                    container.firstChild.remove();
                }
                // Añadimos el nuevo elemento de la página al contenedor.
                container.appendChild(el)
            }
        }
    }

    // 1. Maneja la ruta inicial: Cuando la página carga, llamamos a handleRoute
    // con la ruta actual del navegador (location.pathname) para mostrar la primera vista.
    handleRoute(location.pathname);

    // 2. Escucha los cambios en el historial: El evento "popstate" se dispara cuando el usuario
    // usa los botones de "atrás" o "adelante" del navegador. Al escucharlo, nos aseguramos
    // de que nuestra app reaccione y muestre la página correcta.
    window.addEventListener("popstate", () => handleRoute(location.pathname));
}