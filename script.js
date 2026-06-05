//Función que me aplica el estilo a la opciòn seleccionada y quita la previamente seleccionada
function seleccionar(link) {
    var opciones = document.querySelectorAll('#links  a');
    opciones[0].className = "";
    opciones[1].className = "";
    opciones[2].className = "";
    opciones[3].className = "";
    opciones[4].className = "";
    link.className = "seleccionado";

    //Hacemos desaparecer el menu una vez que se ha seleccionado una opcion
    //en modo responsive
    var x = document.getElementById("nav");
    x.className = "";
}

//función que muestra el menu responsive
function responsiveMenu() {
    var x = document.getElementById("nav");
    if (x.className === "") {
        x.className = "responsive";
    } else {
        x.className = "";
    }
}

//detecto el scrolling para aplicar la animación del la barra de habilidades
window.onscroll = function() { efectoHabilidades() };

//funcion que aplica la animación de la barra de habilidades
function efectoHabilidades() {
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if (distancia_skills >= 300) {
        document.getElementById("html").classList.add("barra-progreso1");
        document.getElementById("js").classList.add("barra-progreso2");
        document.getElementById("bd").classList.add("barra-progreso3");
        document.getElementById("ps").classList.add("barra-progreso4");
    }

}

const textos = [
  "Desarrollador Web 💻",
  "Frontend & Backend 🚀",
  "Diseño moderno y responsivo 🎨"
];

let indexTexto = 0;
let indexLetra = 0;
const typingElement = document.getElementById("typing");

function escribirTexto() {
  if (indexLetra < textos[indexTexto].length) {
    typingElement.textContent += textos[indexTexto].charAt(indexLetra);
    indexLetra++;
    setTimeout(escribirTexto, 80);
  } else {
    setTimeout(borrarTexto, 1500);
  }
}

function borrarTexto() {
  if (indexLetra > 0) {
    typingElement.textContent = textos[indexTexto].substring(0, indexLetra - 1);
    indexLetra--;
    setTimeout(borrarTexto, 50);
  } else {
    indexTexto = (indexTexto + 1) % textos.length;
    setTimeout(escribirTexto, 300);
  }
}

escribirTexto();

