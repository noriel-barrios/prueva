# Biblioteca Universitaria: préstamo a domicilio

Proyecto semestral de Desarrollo de Software V (8400), II semestre de 2026. Equipo 03, grupo 4GS121, Universidad Tecnológica de Panamá, Centro Regional de Veraguas. Profesor José Peralta B.

| Integrante | Código | Aporte en la base del proyecto |
| --- | --- | --- |
| Noriel Barrios | 4GS121-03 | Portada y menú compartido |
| Victorio Cibala | 4GS121-04 | Catálogo y carga de títulos desde JSON |
| Hector Uribe | 4GS121-15 | Formulario, tabla de préstamos y lógica de renovación |

[Sitio publicado](https://noriel-barrios.github.io/2026ii-dsv-proyecto-4gs121-eq03/) · [Repositorio del equipo](https://github.com/noriel-barrios/2026ii-dsv-proyecto-4gs121-eq03)

## Cómo abrirlo

Desde la carpeta que contiene `index.html`, ejecuta `python -m http.server 8000` o abre esa carpeta con Live Server. En Python, visita [http://localhost:8000/](http://localhost:8000/). El doble clic abre el sitio con `file://` y permite comprobar el menú de respaldo y los errores de carga de las tablas.

## Páginas y datos

- `index.html` explica las reglas del servicio y enlaza al reglamento.
- `catalogo.html` construye las tablas desde `data/catalogo.json` y `data/cuenta.json`.
- `prestamo.html` valida una solicitud y confirma la simulación en el navegador.
- `creditos.html` identifica al equipo y documenta las fuentes y licencias.
- `menu.html` contiene la lista de navegación común. `assets/` reúne estilos, scripts, imágenes y la fuente local.

El navegador obtiene menú y datos por GET. Al pulsar **Renovar**, se verifica la cuenta y se suman siete días a la devolución. Cada préstamo admite hasta tres renovaciones si la cuenta está al día. El ejemplar e.1 se reserva para sala. La cuenta vuelve a su estado inicial al recargar. En un sitio estático, un formulario válido se puede comprobar localmente. El registro de solicitudes requeriría un servidor que procese el POST.

## Pruebas para la exposición

| Caso | Comprobación |
| --- | --- |
| Carga normal | Revisar la fecha del catálogo, los cinco títulos, los dos préstamos y la consola |
| Sin servidor | Abrir `catalogo.html` por doble clic |
| Sin menú | Retirar temporalmente `menu.html` y comprobar el enlace de respaldo |
| Datos ausentes | Retirar `data/catalogo.json`, restaurarlo y pulsar Reintentar |
| Límite | Renovar Clean Code dos veces y comprobar el aviso y el bloqueo |
| Multas o adeudos | Probar `"multas": 2.5` y `"adeudos": true` por separado en una copia local |
| Formulario | Intentar un envío vacío y otro con correo ajeno al dominio institucional |
| Adaptable | Revisar el sitio a 320 px y alternar el modo oscuro del sistema |

La base conserva los aportes de los PR [#2, menú](https://github.com/noriel-barrios/2026ii-dsv-lab04-4gs121-eq03/pull/2), [#3, catálogo](https://github.com/noriel-barrios/2026ii-dsv-lab04-4gs121-eq03/pull/3) y [#4, préstamos](https://github.com/noriel-barrios/2026ii-dsv-lab04-4gs121-eq03/pull/4) del Laboratorio 4.
