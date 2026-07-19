const canciones = [
{
    titulo: "QUE MARAVILLA ES TENER UNA FAMILIA",
    archivo: "canciones/QUE_MARAVILLA_ES_TENER_UNA_FAMILIA/cancion.txt"
},
{
    titulo: "A DIOS EL PADRE CELESTIAL",
    archivo: "canciones/A_DIOS_EL_PADRE_CELESTIAL/cancion.txt"
},
{
    titulo: "AUNQUE MIS OJOS",
    archivo: "canciones/AUNQUE_MIS_OJOS/cancion.txt"
},
{
    titulo: "LEVANTO MIS MANOS",
    archivo: "canciones/LEVANTO_MIS_MANOS/cancion.txt"
},
{
    titulo: "AL QUE ME CIÑE DE PODER",
    archivo: "canciones/AL_QUE_ME_CIÑE_DE_PODER/cancion.txt"
},
{
    titulo: "DONDE ESTA EL ESPIRITU DE DIOS",
    archivo: "canciones/DONDE_ESTA_EL_ESPIRITU_DE_DIOS/cancion.txt"
},
{
    titulo: "POR LA SOMBRA DE PEDRO",
    archivo: "canciones/POR_LA_SOMBRA_DE_PEDRO/cancion.txt"
},
];

const listaCanciones = document.getElementById("lista-canciones");
const visorCancion = document.getElementById("visor-cancion");
const pantallaLista = document.getElementById("pantalla-lista");
const contenidoCancion = document.getElementById("contenido-cancion");
const tituloCancion = document.getElementById("titulo-cancion");
const btnVolver = document.getElementById("btnVolver");
let desdeLista = false;


// =========================
// CREAR LISTA DE CANCIONES
// =========================
// Guardará la relación canción <-> botón
const botonesCanciones = [];

canciones.forEach(cancion => {

    const boton = document.createElement("button");
    boton.textContent = cancion.titulo;

    boton.onclick = () => {

    desdeLista = false;

    cargarCancion(cancion);

};

    listaCanciones.appendChild(boton);

    botonesCanciones.push({
        titulo: cancion.titulo,
        boton: boton
    });

});



// =========================
// CARGAR CANCIÓN
// =========================

function cargarCancion(cancion){

    fetch(cancion.archivo)
    .then(respuesta => respuesta.text())
    .then(texto => {

        tituloCancion.textContent = cancion.titulo;

        contenidoCancion.innerHTML = "";

        const lineas = texto.split("\n");

        lineas.forEach(linea => {

            linea = linea.trim();

            if(
                linea === "" ||
                linea.startsWith("#") ||
                linea.startsWith("TITULO=") ||
                linea.startsWith("TONO=")
            ){
                return;
            }

            crearLinea(linea);

        });
listaCanciones.style.display = "none";
pantallaLista.style.display = "none";
visorCancion.style.display = "block";

if(desdeLista){

    btnVolver.textContent = "← Volver a Mi Lista";

}else{

    btnVolver.textContent = "← Volver";

}
    });

}


// =========================
// CREAR LÍNEA
// (la haremos en la Parte 2)
// =========================



// =========================
// BOTÓN VOLVER
// =========================

btnVolver.onclick = () => {


    visorCancion.style.display = "none";

    if(desdeLista){

        pantallaLista.style.display = "block";

    }else{

        listaCanciones.style.display = "block";

    }

    contenidoCancion.innerHTML = "";

};


function crearLinea(linea){

    const contenedor = document.createElement("div");
    contenedor.className = "linea";

    // Divide la línea en acordes y texto
    const partes = linea.split(/(\[[^\]]+\])/);

    let acordePendiente = "";

    partes.forEach(parte => {

        if(parte.startsWith("[") && parte.endsWith("]")){

            acordePendiente = parte.slice(1,-1);
            return;

        }

        // Divide el texto en palabras conservando los espacios
        const palabras = parte.split(/(\s+)/);

        palabras.forEach(palabra =>{

            if(palabra === ""){
                return;
            }

            const bloque = document.createElement("div");
            bloque.className = "palabra";

            const acorde = document.createElement("div");
            acorde.className = "acorde";

            const texto = document.createElement("div");
            texto.className = "texto";

            if(/\s+/.test(palabra)){

                texto.textContent = palabra;
                acorde.innerHTML = "&nbsp;";

            }else{

                texto.textContent = palabra;

                if(acordePendiente !== ""){

                    acorde.textContent = acordePendiente;
                    acordePendiente = "";

                }else{

                    acorde.innerHTML = "&nbsp;";

                }

            }

            bloque.appendChild(acorde);
            bloque.appendChild(texto);

            contenedor.appendChild(bloque);

        });

    });

    contenidoCancion.appendChild(contenedor);

}
