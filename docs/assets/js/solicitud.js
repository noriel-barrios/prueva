const formularioSolicitud = document.querySelector("#solicitud");
const estadoSolicitud = document.querySelector("#estado-solicitud");
const retiro = formularioSolicitud.elements.retiro;
const hoy = new Date();
const anio = hoy.getFullYear();
const mes = String(hoy.getMonth() + 1).padStart(2, "0");
const dia = String(hoy.getDate()).padStart(2, "0");

retiro.min = `${anio}-${mes}-${dia}`;

// El evento submit ocurre después de pasar la validación nativa.
formularioSolicitud.addEventListener("submit", (evento) => {
  evento.preventDefault();
  estadoSolicitud.textContent = "Datos validados. La solicitud se simuló en el navegador.";
});

function borrarEstadoSolicitud() {
  estadoSolicitud.textContent = "";
}

formularioSolicitud.addEventListener("input", borrarEstadoSolicitud);
formularioSolicitud.addEventListener("reset", borrarEstadoSolicitud);
