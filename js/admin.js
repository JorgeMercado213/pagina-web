//Tabla - empleados
fetch("http://localhost/taller1/json/empleados.json")
  .then(res => res.json())
  .then(data => {
    let tabla = document.getElementById("tablaEmpleados");

    for (let i = 0; i < data.length; i++) {
      let fila = "<tr>" +
                   "<td>" + data[i].id + "</td>" +
                   "<td>" + data[i].nombre + "</td>" +
                   "<td>" + data[i].cedula + "</td>" +
                   "<td>" + data[i].rol + "</td>" +
                   "<td>" + data[i].estado + "</td>" +
                   "<td><a href='#' class='editar'>Editar</a></td>" +
                 "</tr>";
      tabla.innerHTML += fila;
    }
  })

  //Agregar Empleado
  const Agregar = () =>{
    let id = document.getElementById("id").value;
    let nombre = document.getElementById("nombre").value;
    let cedula = document.getElementById("cedula").value;
    let usuario = document.getElementById("usuario").value;
    let contraseña = document.getElementById("contraseña").value;
    let rol = document.getElementById("rol").value;

    if (id !== "" && nombre !== "" && cedula !== "" && usuario !== "" && contraseña !== "" && rol !== "") {
        alert("Registro Exitosamente Completado.")

    } else {
        alert("Campos Incompletos.")
    }
  }

//Tabla - Asistencias
fetch("http://localhost/taller1/json/asistencias.json")
  .then(res => res.json())
  .then(data => {
    let tabla = document.getElementById("tablaAsistencia");

    for (let i = 0; i < data.length; i++) {
      let fila = "<tr>" +
                   "<td>" + data[i].id + "</td>" +
                   "<td>" + data[i].empleado + "</td>" +
                   "<td>" + data[i].fecha + "</td>" +
                   "<td>" + data[i].estado + "</td>" +
                 "</tr>";
      tabla.innerHTML += fila;
    }
  })
  
//Tabla - Vacaciones
fetch("http://localhost/taller1/json/vacaciones.json")
  .then(res => res.json())
  .then(data => {
    let tabla = document.getElementById("tablaVacaciones");

     for (let i = 0; i < data.length; i++) {
      let fila = "<tr>" +
                   "<td>" + data[i].id + "</td>" +
                   "<td>" + data[i].empleado + "</td>" +
                   "<td>" + data[i].desde + "</td>" +
                   "<td>" + data[i].hasta + "</td>" +
                   "<td>" + data[i].estado + "</td>" +
                   "<td><a href='#' class='editar'>Editar</a></td>" +
                 "</tr>";
      tabla.innerHTML += fila;
    }
  })

//Tabla- reportes
fetch("http://localhost/taller1/json/reportes.json")
  .then(res => res.json())
  .then(data => {
    let tabla = document.getElementById("tablaReportes");

    for (let i = 0; i < data.length; i++) {
      let fila = "<tr>" +
                   "<td>" + data[i].id + "</td>" +
                   "<td>" + data[i].empleado + "</td>" +
                   "<td>" + data[i].tipo + "</td>" +
                   "<td>" + data[i].fecha + "</td>" +
                   "<td>" + data[i].estado + "</td>" +
                   "<td><a href='#' class='editar'>Ver</a></td>" +
                 "</tr>";
      tabla.innerHTML += fila;
    }
  })