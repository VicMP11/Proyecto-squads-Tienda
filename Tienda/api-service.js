async function obtenerProductosAPI() {
    try {
        const respuesta = await fetch('https://fakestoreapi.com/products');

        if (!respuesta.ok) {
            throw new Error(`Error en la petición: ${respuesta.status}`);
        }

        const datosBrutos = await respuesta.json();

        const productosFormateados = datosBrutos.map(item => {
            return {
                id: item.id.toString(),
                nombre: item.title,
                precio: item.price,
                descripcion: item.description,
                imagen: item.image,
                categoria: item.category
            };
        });

        console.log("Datos transformados correctamente:", productosFormateados);
        
        return productosFormateados;

    } catch (error) {
        console.error("Fallo al obtener productos:", error);
        return [];
    }
}
export {
    obtenerProductosAPI
}