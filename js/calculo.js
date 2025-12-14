
document.querySelectorAll(".flex").forEach(producto => {
        
    let sumar = producto.querySelector(".sumar");
    let restar = producto.querySelector(".restar");
    let precio = producto.querySelector(".precio");
    let calculo = producto.querySelector(".calculo");
    let mostrar = producto.querySelector(".mostrar");
    let resultado = document.querySelector("#resultado");
    

    let contador = 0;

    // Convertir el precio del <p> a número
    let precioNumero = parseFloat(precio.textContent);

    // Mostrar valor inicial
    mostrar.value = contador;
    calculo.value = 0;  
    resultado.value = 0;  

    sumar.addEventListener("click", function() {
        contador++;
        mostrar.value = contador;
        calculo.value = contador * precioNumero;  
        actualizarTotal();    
    });

    restar.addEventListener("click", function() {
        if (contador > 0) {
            contador--;
            mostrar.value = contador;
            calculo.value = contador * precioNumero;
            actualizarTotal();
        }
    });

    
    // Función para actualizar el total
    function actualizarTotal() {
        let total = 0;
        document.querySelectorAll(".calculo").forEach(c => {
            total += parseFloat(c.value) || 0;
        });
        resultado.value = total + "€";
    }

});