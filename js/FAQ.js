    // ------------------- Funciones next() y bind() ------------------------

        $(document).ready(function(){

            $(".respuesta").hide(); // Ocultamos las respuestas

            $(".principal h3").toggle(function(){
                $(this).next(".respuesta").fadeIn();
                // this = el elemento h3 en el que se hizo clic
                // next(".respuesta") busca el siguiente div con clase "respuesta"
                // justo después del h3 que activó el clic
                $(this).addClass("cerrar"); /*modifica el signo + por el - en el h3 seleccionado*/
            }, function(){
                $(this).next(".respuesta").fadeOut();
                $(this).removeClass("cerrar"); /*restura el signo - por el + en el h3 seleccionado*/
            });

        })