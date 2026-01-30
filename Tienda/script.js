document.addEventListener('DOMContentLoaded', () => {
    const botonAcceso = document.querySelector('.boton-acceso');
    if (botonAcceso) {
        botonAcceso.addEventListener('click', () => {
            const user = prompt("Usuario:");
            if (user) botonAcceso.textContent = `Hola, ${user}`;
        });
    }
});





document.addEventListener('DOMContentLoaded', () => {
    const buscador = document.querySelector('.caja-busqueda');
    const productos = document.querySelectorAll('.tarjeta-producto');
    const botonesCompra = document.querySelectorAll('.boton-comprar');

    if (buscador) {
        buscador.addEventListener('input', () => {
            const termino = buscador.value.toLowerCase();
            productos.forEach(tarjeta => {
                const nombre = tarjeta.querySelector('h4').textContent.toLowerCase();
                tarjeta.style.display = nombre.includes(termino) ? "flex" : "none";
            });
        });
    }

    botonesCompra.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const tarjeta = e.target.closest('.tarjeta-producto');
            const producto = {
                id: tarjeta.querySelector('h4').textContent, 
                nombre: tarjeta.querySelector('h4').textContent,
                precio: parseFloat(tarjeta.querySelector('.precio').textContent.replace('€', '')),
                imagen: tarjeta.querySelector('img').src,
                cantidad: 1
            };
            gestionarCarrito(producto);
        });
    });

    function gestionarCarrito(producto) {
        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        const existe = carrito.find(item => item.id === producto.id);

        if (existe) {
            existe.cantidad++;
        } else {
            carrito.push(producto);
        }

        localStorage.setItem('carrito', JSON.stringify(carrito));
        
    }
});









document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.querySelector('.lista-productos');
    const subtotalTxt = document.querySelector('.fila-resumen span:last-child');
    const totalTxt = document.querySelector('.total span:last-child');
    const botonFinalizar = document.querySelector('.boton-finalizar');

    function renderizar() {
        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        if (!contenedor) return; 
        
        contenedor.innerHTML = carrito.length === 0 ? '<p>El carrito está vacío.</p>' : '';
        let sumaTotal = 0;

        carrito.forEach((item, i) => {
            sumaTotal += item.precio * item.cantidad;
            const article = document.createElement('article');
            article.className = 'item-carrito';
            article.innerHTML = `
                <img src="${item.imagen}" style="width:60px; border-radius:5px;">
                <div class="detalles-item">
                    <h4>${item.nombre}</h4>
                    <p>${item.precio.toFixed(2)}€ c/u</p>
                </div>
                <div class="control-cantidad">
                    <button onclick="actualizar(${i}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="actualizar(${i}, 1)">+</button>
                </div>
                <div class="precio-item">${(item.precio * item.cantidad).toFixed(2)}€</div>
                <button class="boton-eliminar" onclick="borrar(${i})">×</button>
            `;
            contenedor.appendChild(article);
        });

        subtotalTxt.textContent = `${sumaTotal.toFixed(2)}€`;
        totalTxt.textContent = `${sumaTotal.toFixed(2)}€`;
    }

    window.actualizar = (i, cambio) => {
        let carrito = JSON.parse(localStorage.getItem('carrito'));
        carrito[i].cantidad += cambio;
        if (carrito[i].cantidad <= 0) carrito.splice(i, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        renderizar();
    };

    window.borrar = (i) => {
        let carrito = JSON.parse(localStorage.getItem('carrito'));
        carrito.splice(i, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        renderizar();
    };

    if (botonFinalizar) {
        botonFinalizar.addEventListener('click', () => {
            if (JSON.parse(localStorage.getItem('carrito'))?.length > 0) {
                alert("¡Pedido realizado con éxito!");
                localStorage.removeItem('carrito');
                renderizar();
            } else {
                alert("Carrito vacío");
            }
        });
    }

    renderizar();
});
