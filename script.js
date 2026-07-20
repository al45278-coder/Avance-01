document.addEventListener("DOMContentLoaded", () => {

    const productos = document.querySelectorAll(
        ".contenedor-productos"
    );

    const indicadores = document.querySelectorAll(".indicador");

    const btnIzquierda = document.getElementById("btn-izquierda");
    const btnDerecha = document.getElementById("btn-derecha");

    let indiceActual = 0;
    let intervaloAutomatico;

    function mostrarProducto(indice) {

        if (productos.length === 0) {
            return;
        }

        // Regresa al último producto.
        if (indice < 0) {
            indiceActual = productos.length - 1;
        }

        // Regresa al primer producto.
        else if (indice >= productos.length) {
            indiceActual = 0;
        }

        else {
            indiceActual = indice;
        }

        productos.forEach((producto, posicion) => {

            producto.classList.toggle(
                "activo",
                posicion === indiceActual
            );

        });

        indicadores.forEach((indicador, posicion) => {

            indicador.classList.toggle(
                "activo",
                posicion === indiceActual
            );

        });

    }

    btnIzquierda.addEventListener("click", () => {
        mostrarProducto(indiceActual - 1);
    });

    btnDerecha.addEventListener("click", () => {
        mostrarProducto(indiceActual + 1);
    });

    mostrarProducto(indiceActual);

});