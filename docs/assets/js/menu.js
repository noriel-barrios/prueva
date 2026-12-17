/* Carga el menú compartido y conserva el enlace de respaldo si falla. */
async function cargarMenu() {
  const nav = document.querySelector("#menu");

  try {
    // A1: Solicitar el menú y leer la respuesta.
    const respuesta = await fetch("menu.html");
    if (!respuesta.ok) {
      throw new Error(`menu.html respondió ${respuesta.status}`);
    }

    const texto = await respuesta.text();

    // A2: Obtener la lista del menú.
    const documento = new DOMParser().parseFromString(texto, "text/html");
    const lista = documento.querySelector("ul");

    // A3: Marcar el enlace de la página actual.
    const actual = location.pathname.split("/").pop() || "index.html";
    for (const enlace of lista.querySelectorAll("a")) {
      if (enlace.getAttribute("href") === actual) {
        enlace.setAttribute("aria-current", "page");
      }
    }

    // A4: Reemplazar la lista que sirve de respaldo.
    nav.querySelector("ul").replaceWith(lista);
  } catch (error) {
    console.warn("Se usa el menú de respaldo:", error.message);
  }
}

cargarMenu();
