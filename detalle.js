// Obtener el parámetro "id" de la URL
const params = new URLSearchParams(window.location.search);
const planetaId = params.get("id");
console.log("ID del planeta:", planetaId);

const url = `https://dragonball-api.com/api/planets/${planetaId}`;

// Consumimos la API para ese planeta
fetch(url)
  .then(response => response.json())
  .then(planeta => {
    console.log("Datos del planeta:", planeta);
    const contenedor = document.getElementById("detalle-planeta");

    contenedor.innerHTML = `
    <h2>${planeta.name}</h2>
    <img src="${planeta.image}" alt="${planeta.name}">
    <p><strong>Descripción:</strong> ${planeta.description || "Sin descripción disponible"}</p>
    <p><strong>Habitantes:</strong> ${planeta.population || "Desconocido"}</p>`;

  })
  .catch(error => console.error("Error al obtener el planeta:", error));
