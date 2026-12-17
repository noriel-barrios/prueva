const formatoFechaBiblioteca = new Intl.DateTimeFormat("es-PA", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatearFecha(iso) {
  return formatoFechaBiblioteca.format(new Date(`${iso}T00:00:00Z`));
}

function crearFecha(iso) {
  const time = document.createElement("time");
  time.dateTime = iso;
  time.textContent = formatearFecha(iso);
  return time;
}
