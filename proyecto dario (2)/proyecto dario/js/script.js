import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAlI8xvH9haoMZ4n21-Eg9pyUvr4lGoiO4",
  authDomain: "proyecto-dario-fd24b.firebaseapp.com",
  databaseURL: "https://proyecto-dario-fd24b-default-rtdb.firebaseio.com",
  projectId: "proyecto-dario-fd24b",
  storageBucket: "proyecto-dario-fd24b.appspot.com",
  messagingSenderId: "436059605841",
  appId: "1:436059605841:web:e863884db1ad645e6ee170",
  measurementId: "G-70KPV447GD"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Función para calcular promedio
function calcularPromedio(n1, n2, n3) {
  return ((n1 + n2 + n3) / 3).toFixed(2);
}

// Función para guardar en la base de datos
function guardarNotas(n1, n2, n3, promedio, asignatura) {
  const notasRef = ref(db, "notas");
  const nuevaNota = {
    nota1: n1,
    nota2: n2,
    nota3: n3,
    promedio: promedio,
    asignatura: asignatura,
    fecha: new Date().toLocaleString()
  };

  push(notasRef, nuevaNota)
    .then(() => {
      document.getElementById("resultado").textContent =
        `Notas guardadas con promedio: ${promedio}`;
      document.getElementById("resultado").style.color = "blue";
    })
    .catch((error) => {
      document.getElementById("resultado").textContent =
        `Error al guardar: ${error.message}`;
      document.getElementById("resultado").style.color = "red";
    });
}

// Mostrar las notas en la tabla en tiempo real
function mostrarNotas() {
  const notasRef = ref(db, "notas");

  onValue(notasRef, (snapshot) => {
    const tabla = document.getElementById("tablaNotas");
    tabla.innerHTML = "";

    if (!snapshot.exists()) {
      tabla.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; color:gray;">
            No hay registros guardados
          </td>
        </tr>
      `;
      return;
    }

    snapshot.forEach((childSnapshot) => {
      const { nota1, nota2, nota3, promedio, fecha, asignatura } = childSnapshot.val();
      const clasePromedio = parseFloat(promedio) >= 7 ? 'promedio-alto' : 'promedio-bajo';

      const fila = `
        <tr>
          <td>${asignatura}</td>
          <td>${nota1}</td>
          <td>${nota2}</td>
          <td>${nota3}</td>
          <td class="${clasePromedio}">${promedio}</td>
          <td>${fecha}</td>
        </tr>
      `;
      tabla.innerHTML += fila;
    });
  });
}

// Evento para el formulario
document.getElementById("notaForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let n1 = parseFloat(document.getElementById("nota1").value);
  let n2 = parseFloat(document.getElementById("nota2").value);
  let n3 = parseFloat(document.getElementById("nota3").value);
  let asignatura = document.getElementById("asignatura").value;

  if ([n1, n2, n3].some(n => isNaN(n) || n < 0 || n > 10)) {
    alert("Las notas deben estar entre 0 y 10.");
    return;
  }

  let promedio = calcularPromedio(n1, n2, n3);
  guardarNotas(n1, n2, n3, promedio, asignatura);
  e.target.reset();
});

// Cargar tabla en tiempo real
mostrarNotas();
