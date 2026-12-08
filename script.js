var productos = [];

function agregarProducto() {
    var campo = document.getElementById("producto");
    var nombre = campo.value.trim();

    if (nombre === "") {
        alert("Escribe un producto primero");
    } else {
        productos.push({
            nombre: nombre,
            comprado: false
        });

        campo.value = "";
        mostrarProductos();
    }
}

function mostrarProductos() {
    var lista = document.getElementById("lista");
    var contador = document.getElementById("contador");

    lista.innerHTML = "";

    var pendientes = 0;

    productos.forEach(function(producto, indice) {
        var elemento = document.createElement("li");

        var texto = document.createElement("span");
        texto.textContent = producto.nombre;

        if (producto.comprado) {
            texto.classList.add("comprado");
        } else {
            pendientes++;
        }

        texto.onclick = function() {
            productos[indice].comprado = !productos[indice].comprado;
            mostrarProductos();
        };

        var boton = document.createElement("button");
        boton.textContent = "Eliminar";
        boton.classList.add("eliminar");

        boton.onclick = function() {
            productos.splice(indice, 1);
            mostrarProductos();
        };

        elemento.appendChild(texto);
        elemento.appendChild(boton);

        lista.appendChild(elemento);
    });

    contador.textContent = "Productos pendientes: " + pendientes;
}
