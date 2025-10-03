//Muestra un reporte general
let cargarReportes = () => {
  fetch("http://localhost/taller1/json/gerente_reporte.json")
    .then(res => res.json())
    .then(data => {
      let tabla = document.getElementById("tablaReportes");

      tabla.innerHTML = "<tr><th>Empleado</th><th>Asistencias</th><th>Vacaciones</th><th>Solicitudes Pendientes</th></tr>";

      for (let i = 0; i < data.length; i++) {
        let fila = "<tr>" +
          "<td>" + data[i].nombre + "</td>" +
          "<td>" + data[i].asistencias + "</td>" +
          "<td>" + data[i].vacaciones + "</td>" +
          "<td>" + data[i].pendientes + "</td>" +
          "</tr>";
        tabla.innerHTML += fila;
      }
    })
}

let cargarEstadisticas = () => {
  fetch("http://localhost/taller1/json/gerente_estadisticas.json")
    .then(res => res.json())
    .then(data => {
      let est = document.getElementById("estadisticas");

      est.innerHTML =
        "<p>Total de empleados: " + data[0].totalEmpleados + "</p>" +
        "<p>Promedio de asistencias: " + data[0].promedioAsistencias + "</p>" +
        "<p>Total de vacaciones tomadas: " + data[0].totalVacaciones + "</p>" +
        "<p>Solicitudes pendientes: " + data[0].solicitudesPendientes + "</p>";
    })
}

