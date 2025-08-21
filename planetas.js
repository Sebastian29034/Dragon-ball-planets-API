const url = "https://dragonball-api.com/api/planets";

fetch(url)
  .then(response => response.json())
  .then(data => {
    const planetas = data.items; // La lista de planetas está en "items"
    const contenedor = document.getElementById("contenedor-planetas");

    planetas.forEach(planeta => {
      // Crear un div para cada planeta
      const card = document.createElement("div");
      card.classList.add("planeta-card");

      // Contenido de la tarjeta
      card.innerHTML = `
        <img src="${planeta.image}" alt="${planeta.name}">
        <h3>${planeta.name}</h3>
        <a href="detalle.html?id=${planeta.id}">Ver detalles</a>
      `;

      // Agregar la tarjeta al contenedor
      contenedor.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Error al consumir la API:", error);
  });
