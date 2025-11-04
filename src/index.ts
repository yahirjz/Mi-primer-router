// Importamos la función que inicializa el enrutador desde el archivo router.ts.
import { initRouter } from "./router";

// Usamos una IIFE (Immediately Invoked Function Expression) para encapsular nuestro código.
// Esto crea un scope privado y evita contaminar el scope global.
(function(){
    // Buscamos en el documento HTML el elemento que tiene la clase "root".
    const root = document.querySelector('.root');

    // Es una buena práctica verificar si el elemento fue encontrado antes de usarlo.
    // Si 'root' no es null, entonces llamamos a initRouter.
    if (root) {
        initRouter(root);
    }
})()