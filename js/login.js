window.btnLogin = () => {
    let usuario = document.getElementById("usuario_txt").value;
    let contraseña = document.getElementById("contraseña_txt").value;
    let rol = document.getElementById("rol").value;

    
    if (usuario === "" || contraseña === "" || rol === "") {
        alert("Campos incompletos.");
        return;
    }

    
    fetch("http://localhost/taller1/json/usuarios.json")
        .then(response => response.json())
        .then(data => {
            
            let user = data.find(u => u.usuario === usuario && u.contraseña === contraseña && u.rol === rol);

            let redirigir = (rol) => {
                localStorage.setItem("usuario_txt", usuario);
                localStorage.setItem("rol", rol);

                if (rol === "administrador") 
                    window.location.href = "admin.html";
                else if (rol === "empleado") 
                    window.location.href = "empleado.html";
                else if (rol === "gerente") 
                    window.location.href = "gerente.html";
            };

            
            if (user) {
                redirigir(rol);
            } else {
                alert("Usuario, contraseña o rol incorrectos.");
            }
        })
};
