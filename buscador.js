const buscador = document.getElementById("buscador");

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase().trim();

    botonesCanciones.forEach(item => {

        const coincide = item.titulo.toLowerCase().includes(texto);

        item.boton.style.display = coincide ? "block" : "none";

    });

});