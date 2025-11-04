
// Esta función se exporta para que el router pueda importarla y usarla.
// Recibe 'params' como argumento. En nuestro caso, el router le pasa un objeto { goTo: function }.
export function initPageA (params){
    // Creamos un elemento 'div' que será el contenedor principal de esta página.
    const div = document.createElement("div");

    // Usamos innerHTML para definir la estructura interna de la página.
    div.innerHTML = `
    <h1>Página A</h1>
    `;

    // Añadimos un 'event listener'. Cuando el usuario haga clic en este 'div',
    // se llamará a la función 'goTo' que nos pasó el router, para navegar a la página "/b".
    div.addEventListener("click", ()=>{
        params.goTo("/b")
    })
    // La función devuelve el elemento 'div' completamente configurado. El router se encargará de añadirlo al DOM.
    return div
}