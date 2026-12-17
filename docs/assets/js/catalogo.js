/* Construye la tabla «Colección General» a partir del catálogo. */

const cuerpoCatalogo = document.querySelector("#cuerpo-catalogo");
const estadoCatalogo = document.querySelector("#estado-catalogo");
const fechaCatalogo = document.querySelector("#fecha-catalogo");
const totalCatalogo = document.querySelector("#total-catalogo");

// B2 Función auxiliar YA RESUELTA: una celda <td> con su texto y, si se indica, su atributo headers.
//   crearCeldaLibro("Jon Duckett")                → <td>Jon Duckett</td>
//   crearCeldaLibro(1, "lib-3 ej-sala")           → <td headers="lib-3 ej-sala">1</td>
function crearCeldaLibro(texto, headers) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (headers) td.setAttribute("headers", headers);
  return td;
}

function crearFilaLibro(libro, numero) {
  const id = `lib-${numero}`;
  const fila = document.createElement("tr");
  // Encabezado de fila: <th scope="row" id="lib-N"><cite>título</cite></th>
  const th = document.createElement("th");
  th.scope = "row";
  th.id = id;
  const cite = document.createElement("cite");
  cite.textContent = libro.titulo;
  th.append(cite);
  // La celda de disponibles se crea aparte porque puede llevar la clase agotado
  const disponibles = crearCeldaLibro(libro.disponibles, `${id} ej-dom ej-dom-disp`);
  if (libro.disponibles === 0) {
    disponibles.classList.add("agotado");
    disponibles.textContent = "0 · Agotado";
  }
  fila.append(
    th,
    crearCeldaLibro(libro.autor, `${id} col-autor`),
    crearCeldaLibro(libro.anio, `${id} col-anio`),
    crearCeldaLibro(libro.enSala, `${id} ej-sala`),
    crearCeldaLibro(libro.ejemplares, `${id} ej-dom ej-dom-total`),
    disponibles
  );
  return fila;
}

async function cargarCatalogo() {
  // Estado «cargando»
  estadoCatalogo.classList.remove("con-error");
  estadoCatalogo.textContent = "Cargando el catálogo...";
  try {
    const respuesta = await fetch("data/catalogo.json", { cache: "no-cache" });
    if (!respuesta.ok) {
      throw new Error(`el servidor respondió ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    const filas = datos.libros.map((libro, i) => crearFilaLibro(libro, i + 1));
    cuerpoCatalogo.replaceChildren(...filas);
    totalCatalogo.textContent = datos.libros.length;
    fechaCatalogo.replaceChildren("Catálogo actualizado al ", crearFecha(datos.actualizado));
    fechaCatalogo.hidden = false;
    estadoCatalogo.textContent = "";
  } catch (error) {
    console.error("Catálogo:", error);
    estadoCatalogo.classList.add("con-error");
    estadoCatalogo.textContent = "No se pudo cargar el catálogo. ";
    const reintentar = document.createElement("button");
    reintentar.type = "button";
    reintentar.textContent = "Reintentar";
    reintentar.addEventListener("click", cargarCatalogo);
    estadoCatalogo.append(reintentar);
  }
}

cargarCatalogo();
