// app.js

document.addEventListener("DOMContentLoaded", () => {
    // Cargar clientes en tabla
    if (document.getElementById("tabla-clientes")) {
        cargarClientes();
    }

    // Manejo de registro de cliente
    const formCliente = document.getElementById("form-cliente");
    if (formCliente) {
        formCliente.addEventListener("submit", e => {
            e.preventDefault();
            const datos = Object.fromEntries(new FormData(formCliente));
            console.log("Cliente guardado:", datos);
            alert("Cliente registrado");
            window.location.href = "index.html";
        });
    }

    // Facturas
    if (document.getElementById("facturas-create.html") || document.getElementById("btn-agregar-producto")) {
        cargarClientesSelect();
        cargarProductosSelect();
        manejoFactura();
    }
});

function cargarClientes() {
    const clientes = [
        { id: 1, nombre: "Juan Pérez", domicilio: "Calle 1", email: "juan@mail.com" },
        { id: 2, nombre: "Ana López", domicilio: "Calle 2", email: "ana@mail.com" }
    ];
    const tbody = document.querySelector("#tabla-clientes tbody");
    clientes.forEach(c => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${c.nombre}</td>
            <td>${c.domicilio}</td>
            <td>${c.email}</td>
            <td><a href="clientes-create.html?id=${c.id}" class="btn btn-warning btn-sm">Modificar</a></td>
        `;
        tbody.appendChild(tr);
    });
}

function cargarClientesSelect() {
    const clientes = [
        { id: 1, nombre: "Juan Pérez" },
        { id: 2, nombre: "Ana López" }
    ];
    const select = document.getElementById("cliente-factura");
    clientes.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.nombre;
        select.appendChild(opt);
    });
}

function cargarProductosSelect() {
    const productos = [
        { id: 1, nombre: "Producto A" },
        { id: 2, nombre: "Producto B" }
    ];
    const select = document.getElementById("producto-seleccionado");
    productos.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.nombre;
        select.appendChild(opt);
    });
}

function manejoFactura() {
    const btnAgregar = document.getElementById("btn-agregar-producto");
    const productoSelect = document.getElementById("producto-seleccionado");
    const cantidadInput = document.getElementById("cantidad-producto");
    const tablaDetalles = document.querySelector("#tabla-detalles tbody");

    btnAgregar.addEventListener("click", () => {
        const productoId = productoSelect.value;
        const productoNombre = productoSelect.options[productoSelect.selectedIndex].text;
        const cantidad = parseInt(cantidadInput.value, 10);

        if (!productoId || cantidad <= 0) {
            alert("Seleccione un producto y una cantidad válida.");
            return;
        }

        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${productoNombre}</td>
            <td>${cantidad}</td>
            <td><button type="button" class="btn btn-danger btn-sm btn-eliminar">Eliminar</button></td>
        `;
        tablaDetalles.appendChild(fila);

        productoSelect.value = '';
        cantidadInput.value = '1';
    });

    tablaDetalles.addEventListener("click", e => {
        if (e.target.classList.contains("btn-eliminar")) {
            e.target.closest("tr").remove();
        }
    });

    document.getElementById("guardar-factura").addEventListener("click", () => {
        alert("Factura guardada");
        window.location.href = "index.html";
    });
}
