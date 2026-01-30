import { obtenerProductosAPI } from "./api-service.js";

let catalogoProductos = [];

document.addEventListener('DOMContentLoaded', async () => {
    const contenedor = document.getElementById('contenedor-productos');
    const buscador = document.querySelector('.caja-busqueda');
    catalogoProductos = await obtenerProductosAPI();

    const renderizarTienda = (productos) => {
        if (!contenedor) return;
        contenedor.innerHTML = '';

        productos.forEach(prod => {
            const tarjeta = document.createElement('article');
            tarjeta.className = 'tarjeta-producto';
            tarjeta.innerHTML = `
                <div class="imagen-contenedor">
                    <img src="${prod.imagen}" alt="${prod.nombre}">
                </div>
                <div class="info-producto">
                    <div class="fila-superior">
                        <h4>${prod.nombre}</h4>
                        <span class="precio">${prod.precio.toFixed(2)}€</span>
                    </div>
                    <p class="descripcion-corta">${prod.descripcion}</p>
                    <button class="boton-comprar" data-id="${prod.id}">
                        Añadir al carrito
                    </button>
                </div>
            `;
            contenedor.appendChild(tarjeta);
        });

        asignarEventosBotones();
    };

    if (buscador) {
        buscador.addEventListener('input', () => {
            const filtro = buscador.value.toLowerCase();
            const productosFiltrados = catalogoProductos.filter(p => 
                p.nombre.toLowerCase().includes(filtro)
            );
            renderizarTienda(productosFiltrados);
        });
    }

    renderizarTienda(catalogoProductos);
});

function asignarEventosBotones() {
    document.querySelectorAll('.boton-comprar').forEach(boton => {
        boton.onclick = (e) => {
            const id = e.target.getAttribute('data-id');
            añadirAlCarrito(id);
        };
    });
}

window.añadirAlCarrito = (id) => {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const productoBase = catalogoProductos.find(p => p.id === id);
    const existe = carrito.find(item => item.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...productoBase, cantidad: 1 });
    }

    localStorage.setItem('carrito', JSON.stringify(carrito));

};