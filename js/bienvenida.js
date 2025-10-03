const mostrarBienvenida = () => {

    let usuario = localStorage.getItem("usuario_txt");

    let rol = localStorage.getItem("rol");


  if (usuario && rol) {
    document.getElementById("bienvenida").innerHTML =
      `Bienvenido/a, <strong>${usuario}</strong> (Rol: ${rol})`;
  } else {
    window.location.href = "login.html";
  }
};

mostrarBienvenida();
