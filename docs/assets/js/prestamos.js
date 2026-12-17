/* «Mis préstamos» y la regla de renovación de la biblioteca. */

const MAX_RENOVACIONES = 3;    // reglamento: hasta tres veces
const DIAS_POR_RENOVACION = 7;

// Referencias (ya escritas)
const cuerpoPrestamos = document.querySelector("#cuerpo-prestamos");
const estadoPrestamos = document.querySelector("#estado-prestamos");
const totalPrestamos = document.querySelector("#total-prestamos");
const avisoRenovacion = document.querySelector("#aviso-renovacion");

let cuenta = null; // los datos de la cuenta, cuando lleguen

function sumarDias(iso, dias) {
  const fecha = new Date(`${iso}T00:00:00Z`);
  fecha.setUTCDate(fecha.getUTCDate() + dias);
  return fecha.toISOString().slice(0, 10);
}

// C1 motivoParaNoRenovar(prestamo): "" si se puede renovar, o el motivo si no.
function motivoParaNoRenovar(prestamo) {
  if (cuenta.adeudos) return "Tienes adeudos pendientes.";
  if (cuenta.multas > 0) return "Tienes multas sin pagar.";
  if (prestamo.renovaciones >= MAX_RENOVACIONES) return "Ya usaste las tres renovaciones.";
  return ""; // se puede renovar
}

// C2 crearFilaPrestamo(prestamo, indice): un <tr> con seis celdas y el botón «Renovar».
function crearFilaPrestamo(prestamo, indice) {
  const fila = document.createElement("tr");

  // 1. Título
  const th = document.createElement("th");
  th.scope = "row";
  th.id = `prestamo-${indice}`;
  const cite = document.createElement("cite");
  cite.textContent = prestamo.titulo;
  th.append(cite);

  // 2 a 4. Ejemplar y fechas
  const ejemplar = document.createElement("td");
  ejemplar.textContent = `e.${prestamo.ejemplar}`;
  const prestado = document.createElement("td");
  prestado.append(crearFecha(prestamo.prestado));
  const devolver = document.createElement("td");
  devolver.append(crearFecha(prestamo.devolver));

  // 5. Renovaciones, con la clase limite al llegar a tres
  const renovaciones = document.createElement("td");
  renovaciones.textContent = `${prestamo.renovaciones} de ${MAX_RENOVACIONES}`;
  if (prestamo.renovaciones >= MAX_RENOVACIONES) {
    renovaciones.classList.add("limite");
  }

  // 6. El botón Renovar
  const accion = document.createElement("td");
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "renovar";
  boton.textContent = "Renovar";
  boton.dataset.indice = indice;
  accion.append(boton);

  const motivo = motivoParaNoRenovar(prestamo);
  if (motivo) {
    boton.disabled = true;
    const nota = document.createElement("span");
    nota.className = "motivo";
    nota.id = `motivo-${indice}`;
    nota.textContent = motivo;
    boton.setAttribute("aria-describedby", nota.id);
    accion.append(nota);
  }

  const celdas = [ejemplar, prestado, devolver, renovaciones, accion];
  const columnas = ["ejemplar", "inicio", "devolucion", "renovaciones", "accion"];
  celdas.forEach((celda, posicion) => {
    celda.setAttribute("headers", `${th.id} prestamo-${columnas[posicion]}`);
  });
  fila.append(th, ...celdas);
  return fila;
}

// C3 pintarPrestamos(): coloca las filas y actualiza el total.
function pintarPrestamos() {
  cuerpoPrestamos.replaceChildren(...cuenta.prestamos.map(crearFilaPrestamo));
  totalPrestamos.textContent = cuenta.prestamos.length;
}

// C4 UN solo manejador "click" en cuerpoPrestamos para todos los «Renovar».
cuerpoPrestamos.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button.renovar");
  if (!boton) return; // el clic no fue en un botón

  const prestamo = cuenta.prestamos[boton.dataset.indice];
  const motivo = motivoParaNoRenovar(prestamo); // se comprueba otra vez
  if (motivo) {
    avisoRenovacion.textContent = motivo;
    return;
  }

  prestamo.renovaciones += 1;
  prestamo.devolver = sumarDias(prestamo.devolver, DIAS_POR_RENOVACION);
  pintarPrestamos();
  avisoRenovacion.replaceChildren(
    `Renovaste «${prestamo.titulo}». Nueva fecha de devolución: `,
    crearFecha(prestamo.devolver),
    ".",
  );
  const botonActual = cuerpoPrestamos.querySelector(`[data-indice="${boton.dataset.indice}"]`);
  (botonActual.disabled ? avisoRenovacion : botonActual).focus();
});

// C5 cargarPrestamos(): fetch y estados, igual que el catálogo.
async function cargarPrestamos() {
  estadoPrestamos.classList.remove("con-error");
  estadoPrestamos.textContent = "Cargando tus préstamos…";

  try {
    const respuesta = await fetch("data/cuenta.json", { cache: "no-cache" });
    if (!respuesta.ok) {
      throw new Error(`el servidor respondió ${respuesta.status}`);
    }
    cuenta = await respuesta.json();
    pintarPrestamos();
    estadoPrestamos.textContent = "";
  } catch (error) {
    console.error("Préstamos:", error);
    estadoPrestamos.classList.add("con-error");
    estadoPrestamos.textContent = "No se pudieron cargar tus préstamos. ";
    const reintentar = document.createElement("button");
    reintentar.type = "button";
    reintentar.textContent = "Reintentar";
    reintentar.addEventListener("click", cargarPrestamos);
    estadoPrestamos.append(reintentar);
  }
}

cargarPrestamos();
