
let tarjetaActual = 0;
// Para reproducir la música, se requiere interacción; se intenta reproducir al primer clic.
const audioElement = document.getElementById("musicaTimeline");
document.addEventListener("DOMContentLoaded", function() {
  document.body.addEventListener("click", function() {
    audioElement.play().catch(err => console.log("Error reproduciendo música:", err));
  }, { once: true });
});
function actualizarTarjeta() {
  let tarjeta = tarjetas[tarjetaActual];
  let container = document.getElementById('tarjetas-container');
  let contenido = `
    <div class="card">
      <h2>${tarjeta.fecha}</h2>
      <p>${tarjeta.descripcion}</p>
      ${
        tarjeta.tipo === "img"
          ? `<img src="${tarjeta.archivo}" alt="Imagen">`
          : `<video controls><source src="${tarjeta.archivo}" type="video/mp4">Tu navegador no soporta videos.</video>`
      }
      <div class="nav-buttons">
        <button onclick="anteriorTarjeta()">⬅ Anterior</button>
        <button onclick="siguienteTarjeta()">Siguiente ➡</button>
      </div>
    </div>
  `;
  container.innerHTML = contenido;
}
function siguienteTarjeta() {
  if (tarjetaActual < tarjetas.length - 1) {
    tarjetaActual++;
    actualizarTarjeta();
  }
}
function anteriorTarjeta() {
  if (tarjetaActual > 0) {
    tarjetaActual--;
    actualizarTarjeta();
  }
}
function volver() {
  audioElement.pause();
  audioElement.currentTime = 0;
  window.location.href = "index.html";
}
actualizarTarjeta();
