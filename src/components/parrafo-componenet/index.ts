// Esta función inicializa el componente. Se la llama una vez para registrar el custom element.
export function initParrafo (){
    // Definimos una clase para nuestro componente.
    // NOTA: Normalmente se extiende de HTMLElement. Extender de HTMLAnchorElement es para casos muy específicos.
    // Si no es un enlace, es mejor usar HTMLElement.
    class Parrafo extends HTMLElement{
        constructor(){
            // El constructor de un custom element siempre debe llamar a super() primero.
            super();
            // Llamamos al método render() para construir la apariencia del componente.
            this.render();
        }
        render(){
            // Creamos un "Shadow DOM". Esto encapsula el HTML y CSS del componente,
            // evitando que los estilos de fuera afecten al componente y viceversa.
            const shadow = this.attachShadow({mode: 'open'});

            // Creamos un div para contener el template de nuestro componente.
            const div = document.createElement('div');
            div.innerHTML = `
                <p>Hol a todos</p>
            `
            // Añadimos el div al Shadow DOM.
            shadow.appendChild(div);
        }
    }
    // Registramos el nuevo elemento en el navegador con la etiqueta "mi-parrafo".
    // A partir de ahora, podemos usar <mi-parrafo></mi-parrafo> en nuestro HTML.
    customElements.define("mi-parrafo", Parrafo);
}
