
// Esperar a que cargue todo el contenido de la página
document.addEventListener("DOMContentLoaded", function () {

    // Elementos del slider
    const slider = document.getElementById("slider");
    const btnIzquierda = document.getElementById("btn-izquierda");
    const btnDerecha = document.getElementById("btn-derecha");
    const productos = document.querySelectorAll(".contenedor-productos");
    const indicadores = document.querySelectorAll(".indicador");

    // Elementos del menú
    const botonMenu = document.getElementById("botonMenu");
    const menuBar = document.getElementById("menuBar");
    const enlacesMenu = document.querySelectorAll(".enlaces a");

    // Botones para solicitar productos
    const botonesProducto = document.querySelectorAll(".solicitar-producto");
    const btnContacto = document.getElementById("btnContacto");

    let posicionActual = 0;

    // Función para mostrar un producto
    function mostrarProducto(posicion) {

        // Si llega al final, regresa al primer producto
        if (posicion >= productos.length) {
            posicionActual = 0;
        } else if (posicion < 0) {
            posicionActual = productos.length - 1;
        } else {
            posicionActual = posicion;
        }

        slider.scrollTo({
            left: slider.offsetWidth * posicionActual,
            behavior: "smooth"
        });

        actualizarIndicadores();
    }
    function actualizarIndicadores() {
        indicadores.forEach(function (indicador, indice) {

            if (indice === posicionActual) {
                indicador.classList.add("activo");
            } else {
                indicador.classList.remove("activo");
            }

        });
    }

    // Botón derecho
    btnDerecha.addEventListener("click", function () {
        mostrarProducto(posicionActual + 1);
    });

    // Botón izquierdo
    btnIzquierda.addEventListener("click", function () {
        mostrarProducto(posicionActual - 1);
    });

    indicadores.forEach(function (indicador) {

        indicador.addEventListener("click", function () {
            const numeroSlide = Number(indicador.dataset.slide);
            mostrarProducto(numeroSlide);
        });

    });

    botonMenu.addEventListener("click", function () {
        menuBar.classList.toggle("activo");

        const icono = botonMenu.querySelector("i");

        if (menuBar.classList.contains("activo")) {
            icono.classList.remove("fa-bars");
            icono.classList.add("fa-xmark");
            botonMenu.setAttribute("aria-label", "Cerrar menú");
        } else {
            icono.classList.remove("fa-xmark");
            icono.classList.add("fa-bars");
            botonMenu.setAttribute("aria-label", "Abrir menú");
        }
    });

    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener("click", function () {
            menuBar.classList.remove("activo");

            const icono = botonMenu.querySelector("i");
            icono.classList.remove("fa-xmark");
            icono.classList.add("fa-bars");
        });

    });

    botonesProducto.forEach(function (boton) {

        boton.addEventListener("click", function () {
            const producto = boton.dataset.producto;

            alert(
                "Seleccionaste: " + producto +
                "\nPróximamente podrás realizar tu pedido."
            );
        });

    });

    btnContacto.addEventListener("click", function () {
        alert(
            "Gracias por contactarnos.\n" +
            "Puedes realizar tu pedido al teléfono 81 0000 0000."
        );
    });

    window.addEventListener("resize", function () {
        slider.scrollLeft = slider.offsetWidth * posicionActual;
    });

});