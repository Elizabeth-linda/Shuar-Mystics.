document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContacto");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const mensaje = document.getElementById("mensaje");
  const errorNombre = document.getElementById("error-nombre");
  const errorEmail = document.getElementById("error-email");
  const errorMensaje = document.getElementById("error-mensaje");
  const charCount = document.getElementById("charCount");
  const estado = document.getElementById("mensajeEstado");
  const btnLimpiar = document.getElementById("btnLimpiar");

  // contador caracteres
  mensaje.addEventListener("input", () => {
    charCount.textContent = `${mensaje.value.length} / 250`;
  });

  // validar formulario
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valido = true;

    // nombre
    if (nombre.value.trim().length < 10) {
      errorNombre.textContent = "El nombre debe tener al menos 10 caracteres.";
      valido = false;
    } else {
      errorNombre.textContent = "";
    }

    // email
    const patronEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!patronEmail.test(email.value.trim())) {
      errorEmail.textContent = "Ingrese un correo válido.";
      valido = false;
    } else {
      errorEmail.textContent = "";
    }

    // mensaje
    if (mensaje.value.trim().length < 50) {
      errorMensaje.textContent = "El mensaje debe tener al menos 50 caracteres.";
      valido = false;
    } else {
      errorMensaje.textContent = "";
    }

    if (valido) {
      estado.textContent = "Formulario enviado correctamente.";
      form.reset();
      charCount.textContent = "0 / 250";
    } else {
      estado.textContent = "Corrige los errores antes de enviar.";
    }
  });

  // limpiar
  btnLimpiar.addEventListener("click", () => {
    form.reset();
    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorMensaje.textContent = "";
    estado.textContent = "";
    charCount.textContent = "0 / 250";
  });

  // botones de productos
  document.querySelectorAll(".btn-detalle").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const prod = e.target.closest(".producto-card").dataset.product;
      alert(`Detalles del producto: ${prod}`);
    });
  });

  document.querySelectorAll(".btn-contacto").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const prod = e.target.closest(".producto-card").dataset.product;
      alert(`Consulta enviada sobre: ${prod}`);
    });
  });
});