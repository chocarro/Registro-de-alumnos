const alumnos = [
{ nombre: "Ana", apellidos: "García López", email: "[ana@gmail.com](mailto:ana@gmail.com)", dni: "12345678A", telefono: "612345678" },
{ nombre: "luis", apellidos: "martinez perez", email: "luisgmail.com", dni: "87654321B", telefono: "98765432" }
];

// Expresiones regulares
const patrones = {
nombre: /^[A-ZÁÉÍÓÚ][a-záéíóú]+$/,
apellidos: /^[A-ZÁÉÍÓÚ][a-záéíóú]+ [A-ZÁÉÍÓÚ][a-záéíóú]+$/,
email: /^[\w.-]+@[a-zA-Z\d.-]+.[a-z]{2,}$/,
dni: /^\d{8}[A-Z]$/,
telefono: /^\d{9}$/
};

const tablaBody = document.querySelector("#tablaAlumnos tbody");
const mensajeValidacion = document.getElementById("mensajeValidacion");

// Mostrar alumnos
function mostrarAlumnos(lista) {
tablaBody.innerHTML = "";
lista.forEach(alumno => {
const fila = document.createElement("tr");
for (let key in alumno) {
const celda = document.createElement("td");
celda.textContent = alumno[key];
fila.appendChild(celda);
}
tablaBody.appendChild(fila);
});
}

mostrarAlumnos(alumnos);

// Añadir nuevo alumno
document.getElementById("alumnoForm").addEventListener("submit", e => {
e.preventDefault();
const nuevo = {
nombre: document.getElementById("nombre").value.trim(),
apellidos: document.getElementById("apellidos").value.trim(),
email: document.getElementById("email").value.trim(),
dni: document.getElementById("dni").value.trim(),
telefono: document.getElementById("telefono").value.trim()
};
alumnos.push(nuevo);
mostrarAlumnos(alumnos);
e.target.reset();
});

// Validar datos
document.getElementById("validarBtn").addEventListener("click", () => {
const filas = tablaBody.querySelectorAll("tr");
let todosValidos = true;

filas.forEach((fila, index) => {
const celdas = fila.querySelectorAll("td");
const alumno = alumnos[index];


Object.keys(patrones).forEach((campo, i) => {
  const esValido = patrones[campo].test(alumno[campo]);
  celdas[i].classList.remove("invalid");
  celdas[i].removeAttribute("title");

  if (!esValido) {
    todosValidos = false;
    celdas[i].classList.add("invalid");
    celdas[i].title = `Valor inválido en ${campo}`;
  }
});


});

if (todosValidos) {
mensajeValidacion.textContent = "✅ Todos los datos son válidos";
mensajeValidacion.className = "ok";
} else {
mensajeValidacion.textContent = "❌ Hay errores en los datos";
mensajeValidacion.className = "error";
}
});

// Búsqueda con expresión regular personalizada
document.getElementById("buscarBtn").addEventListener("click", () => {
const regexStr = document.getElementById("regexInput").value.trim();
if (!regexStr) {
mostrarAlumnos(alumnos);
return;
}

try {
const regex = new RegExp(regexStr, "i");
const filtrados = alumnos.filter(a =>
Object.values(a).some(valor => regex.test(valor))
);
mostrarAlumnos(filtrados);
mensajeValidacion.textContent = `🔍 Mostrando resultados para: /${regexStr}/`;
mensajeValidacion.className = "";
} catch (err) {
mensajeValidacion.textContent = "⚠️ Expresión regular no válida";
mensajeValidacion.className = "error";
}
});
