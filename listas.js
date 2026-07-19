const btnLista = document.getElementById("btnLista");
const btnVolverInicio = document.getElementById("btnVolverInicio");

const buscarLista = document.getElementById("buscarLista");
const resultadosBusqueda = document.getElementById("resultadosBusqueda");
const btnAgregarCancion = document.getElementById("btnAgregarCancion");
const listaPersonal = document.getElementById("lista-personal");
const btnEliminarLista = document.getElementById("btnEliminarLista");

let cancionSeleccionada = null;

let listaGuardada = JSON.parse(localStorage.getItem("listaMana")) || [];

function actualizarLista() {

    listaPersonal.innerHTML = "";

    listaGuardada.forEach(titulo => {

       const fila = document.createElement("div");
fila.className = "filaLista";

const texto = document.createElement("div");
texto.className = "itemLista";
texto.textContent = "- " + titulo;

texto.style.cursor = "pointer";

texto.onclick = () => {

    desdeLista = true;

    const cancion = canciones.find(c => c.titulo === titulo);

    if (cancion) {

        cargarCancion(cancion);

    }

};

const boton = document.createElement("button");
boton.className = "btnEliminarCancion";
boton.textContent = "✕";

boton.onclick = () => {

    listaGuardada = listaGuardada.filter(c => c !== titulo);

    actualizarLista();

};

fila.appendChild(texto);
fila.appendChild(boton);
listaPersonal.appendChild(fila);

    });

    localStorage.setItem(
        "listaMana",
        JSON.stringify(listaGuardada)
    );

}
actualizarLista();
//-------------------------
// Abrir pantalla
//-------------------------

btnLista.onclick = () => {

    listaCanciones.style.display = "none";
    visorCancion.style.display = "none";

    pantallaLista.style.display = "block";

};

//-------------------------
// Volver
//-------------------------

btnVolverInicio.onclick = () => {

    pantallaLista.style.display = "none";

    listaCanciones.style.display = "block";

};

//-------------------------
// Buscar
//-------------------------

buscarLista.addEventListener("input", () => {

    resultadosBusqueda.innerHTML = "";

    cancionSeleccionada = null;

    const texto = buscarLista.value.toLowerCase().trim();

    if(texto===""){
        return;
    }

    canciones.forEach(cancion=>{

        if(cancion.titulo.toLowerCase().includes(texto)){

            const div=document.createElement("div");

            div.className="resultadoCancion";

            div.textContent=cancion.titulo;

            div.onclick=()=>{

                document.querySelectorAll(".resultadoCancion").forEach(r=>{

                    r.classList.remove("resultadoSeleccionado");

                });

                div.classList.add("resultadoSeleccionado");

                cancionSeleccionada=cancion;

            };

            resultadosBusqueda.appendChild(div);

        }

    });

});

//-------------------------
// Agregar
//-------------------------
//-------------------------
// Agregar
//-------------------------

btnAgregarCancion.onclick = () => {

    if (cancionSeleccionada == null) {
        return;
    }

    if (listaGuardada.includes(cancionSeleccionada.titulo)) {
        return;
    }

    listaGuardada.push(cancionSeleccionada.titulo);

    actualizarLista();

    buscarLista.value = "";
    resultadosBusqueda.innerHTML = "";
    cancionSeleccionada = null;

};




//-------------------------
// Eliminar lista
//-------------------------

btnEliminarLista.onclick = () => {

    listaGuardada = [];

    actualizarLista();

};