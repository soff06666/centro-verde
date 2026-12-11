
// ACORDEÓN DE VALORES Y CONSEJOS
var acordeones = document.getElementsByClassName("acordeon");

for (var i = 0; i < acordeones.length; i++) {

    acordeones[i].addEventListener("click", function() {

        this.classList.toggle("activo");

        var panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });

}

var formulario = document.getElementById("formulario-contacto");

// CONFIRMACIÓN DEL FORMULARIO
if (formulario) {

    formulario.addEventListener("submit", function(evento) {

        evento.preventDefault();

        mensajeFormulario.textContent =
            "¡Gracias por comunicarte con Centro Verde! Tu consulta fue registrada.";

        formulario.reset();

        contadorMensaje.textContent = "0 / 500 caracteres";

    });

}

// PREGUNTAS FRECUENTES

var preguntasFrecuentes = document.getElementsByClassName("accordion");

for (var i = 0; i < preguntasFrecuentes.length; i++) {

    preguntasFrecuentes[i].addEventListener("click", function() {

        this.classList.toggle("active");

        var panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });

}

// AMPLIAR CALENDARIO

const calendario = document.querySelector(".imagen-calendario img");

if (calendario) {
    calendario.addEventListener("click", function () {
        calendario.classList.toggle("ampliada");
    });
}

// MENÚ HAMBURGUESA

const botonMenu = document.getElementById("botonMenu");
const menuNavegacion = document.getElementById("menuNavegacion");

botonMenu.addEventListener("click", function() {

    if (menuNavegacion.style.display === "flex") {
        menuNavegacion.style.display = "none";
    } else {
        menuNavegacion.style.display = "flex";
    }

});


// CHAT ASISTENTE CENTRO VERDE

document.body.insertAdjacentHTML("beforeend", `
    <div class="chat-centro-verde">

        <button class="boton-chat" id="botonChat" aria-label="Abrir asistente">
            <span>💬</span>
        </button>

        <div class="ventana-chat" id="ventanaChat">

            <div class="encabezado-chat">
                <div>
                    <strong>Asistente Centro Verde</strong>
                    <p>¡Estamos para ayudarte!</p>
                </div>
                <button id="cerrarChat" aria-label="Cerrar chat">×</button>
            </div>

            <div class="mensajes-chat" id="mensajesChat">
                <div class="mensaje-bot">
                    ¡Hola! Bienvenido a Centro Verde. ¿En qué puedo ayudarte?
                </div>

                <div class="opciones-chat">
                    <button data-pregunta="productos">Productos</button>
                    <button data-pregunta="plantas">Cuidado de plantas</button>
                    <button data-pregunta="horarios">Horarios y ubicación</button>
                    <button data-pregunta="contacto">Contacto</button>
                </div>
            </div>

            <form class="formulario-chat" id="formularioChat">
                <input type="text" id="entradaChat" placeholder="Escribí tu consulta..." autocomplete="off">
                <button type="submit">Enviar</button>
            </form>

        </div>
    </div>
`);

var botonChat = document.getElementById("botonChat");
var ventanaChat = document.getElementById("ventanaChat");
var cerrarChat = document.getElementById("cerrarChat");
var mensajesChat = document.getElementById("mensajesChat");
var formularioChat = document.getElementById("formularioChat");
var entradaChat = document.getElementById("entradaChat");

// ABRIR Y CERRAR CHAT

botonChat.addEventListener("click", function() {
    ventanaChat.classList.toggle("chat-abierto");
});

cerrarChat.addEventListener("click", function() {
    ventanaChat.classList.remove("chat-abierto");
});

// RESPUESTAS DEL ASISTENTE

function responderChat(consulta) {

    var texto = consulta.toLowerCase();
    var respuesta = "";

    if (texto.includes("producto") || texto.includes("semilla") ||
        texto.includes("fertilizante") || texto.includes("herramienta")) {

        respuesta = "En Centro Verde encontrás semillas, fertilizantes, abonos, herramientas e insumos para tus proyectos de huerta y jardín.";

    } else if (texto.includes("planta") || texto.includes("regar") ||
               texto.includes("cuidado") || texto.includes("hoja")) {

        respuesta = "Cada planta tiene necesidades diferentes de luz, agua y sustrato. Contanos qué planta tenés y qué necesitás saber.";

    } else if (texto.includes("horario") || texto.includes("dónde") ||
               texto.includes("ubicación") || texto.includes("dirección")) {

        respuesta = "Estamos en Carmelo, Uruguay. Nuestro horario es de lunes a viernes de 09:00 a 18:00 y los sábados de 08:00 a 12:00.";

    } else if (texto.includes("contacto") || texto.includes("whatsapp") ||
               texto.includes("teléfono")) {

        respuesta = "Podés comunicarte con Centro Verde a través de nuestra sección de Contacto o visitarnos en el vivero.";

    } else {

        respuesta = "¡Gracias por tu consulta! Puedo brindarte información sobre productos, cuidado de plantas, horarios y contacto. ¿Qué te gustaría saber?";

    }

    return respuesta;
}

// MOSTRAR MENSAJES

function agregarMensaje(texto, clase) {

    var mensaje = document.createElement("div");
    mensaje.className = clase;
    mensaje.textContent = texto;

    mensajesChat.appendChild(mensaje);
    mensajesChat.scrollTop = mensajesChat.scrollHeight;
}

// ENVIAR CONSULTAS

function enviarConsulta(consulta) {

    if (consulta.trim() === "") {
        return;
    }

    agregarMensaje(consulta, "mensaje-usuario");

    var respuesta = responderChat(consulta);

    agregarMensaje(respuesta, "mensaje-bot");
}

// BOTONES DE PREGUNTAS

var botonesPreguntas = document.querySelectorAll(".opciones-chat button");

botonesPreguntas.forEach(function(boton) {

    boton.addEventListener("click", function() {

        var pregunta = boton.getAttribute("data-pregunta");

        var consultas = {
            productos: "¿Qué productos tienen?",
            plantas: "¿Cómo puedo cuidar mis plantas?",
            horarios: "¿Cuáles son los horarios y dónde están?",
            contacto: "¿Cómo puedo contactarlos?"
        };

        enviarConsulta(consultas[pregunta]);

    });

});

// FORMULARIO DEL CHAT

formularioChat.addEventListener("submit", function(evento) {

    evento.preventDefault();

    enviarConsulta(entradaChat.value);

    entradaChat.value = "";

});
