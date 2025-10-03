//Historial de vacaciones y asistencia
let cargarHistorial = () => {
    fetch("http://localhost/taller1/json/historiales.json")
    .then(res => res.json())
    .then(data => {
        let asistenciasTable = document.getElementById("tablaAsistencias");
        let vacacionesTable = document.getElementById("tablaVacaciones");

        asistenciasTable.innerHTML = "<tr><th>Fecha</th><th>Estado</th></tr>";
        vacacionesTable.innerHTML = "<tr><th>Desde</th><th>Hasta</th><th>Estado</th></tr>";

        for (let i = 0; i < data.historial.asistencias.length; i++) {
            let fila = "<tr><td>" + data.historial.asistencias[i].fecha + "</td><td>" + data.historial.asistencias[i].estado + "</td></tr>";
            asistenciasTable.innerHTML += fila;
        }

        for (let i = 0; i < data.historial.vacaciones.length; i++) {
            let fila = "<tr><td>" + data.historial.vacaciones[i].desde + "</td><td>" + data.historial.vacaciones[i].hasta + "</td><td>" + data.historial.vacaciones[i].estado + "</td></tr>";
            vacacionesTable.innerHTML += fila;
        }
    })
}

//Historial de solicitudes
let cargarSolicitudes = () => {
    fetch("http://localhost/taller1/json/hist_solicitud.json")
    .then(res => res.json())
    .then(data => {
        let solicitudesTable = document.getElementById("tablaSolicitudes");

        solicitudesTable.innerHTML = "<tr><th>Desde</th><th>Hasta</th><th>Motivo</th><th>Estado</th></tr>";

        for (let i = 0; i < data.solicitudes.length; i++) {
            let fila = "<tr><td>" + data.solicitudes[i].desde + 
            "</td><td>" + data.solicitudes[i].hasta + 
            "</td><td>" + data.solicitudes[i].motivo + 
            "</td><td>" + data.solicitudes[i].estado + "</td></tr>";
            solicitudesTable.innerHTML += fila;
        }
    })
}

//Enviar nueva solicitud
const Enviar = () =>{
    let inicio = document.getElementById("desde").value;
    let fin = document.getElementById("hasta").value;
    let motivo = document.getElementById("motivo").value;

    if (inicio !== "" && hasta !== "" && motivo !== "") {
        alert("Registro Exitosamente Completado.")

    } else {
        alert("Campos Incompletos.")
    }
  }