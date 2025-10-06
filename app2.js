const boton = document.getElementById('boton');

boton.addEventListener('click', () => {
    // 1. USAMOS FETCH PARA PEDIR EL ARCHIVO perfil.json
    fetch("perfil.json")

        // 2. CUÁNDO EL ARCHIVO LLEGA LO CONVERTIMOS A UN OBJETO CON response.json()
        .then(response => response.json())

        // 3. CUÁNDO LOS DATOS ESTÁN LISTOS, EJECUTAMOS EL SIGUIENTE BLOQUE
        .then(data => {
            console.log("Llegaron los datos con exito");

            // 4. MOSTRAMOS LA INFORMACIÓN DEL JSON EN CONSOLA
            console.log("Nombre:", data.nombre);
            console.log("Edad:", data.edad);
            console.log("Profesión:", data.profesion);

            // 5. PODEMOS INCLUSO USARLO PARA MOSTRAR UN MENSAJE PERSONALIZADO
            console.log(`hola ${data.nombre}, ¡bienvenido al sistema!`)
        })

        // 6. SI ALGO SALE MAL (POR EJEMPLO, NO EXISTE EL ARCHIVO), MOSTRAMOS EL ERROR
        .catch(error => {
            console.error("Error al cargar el JSON:", error)
        });
});