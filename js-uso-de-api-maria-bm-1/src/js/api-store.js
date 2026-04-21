
// ===============================
// 1. Obtener productos
// ===============================
async function obtenerProductos() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("Error en la API");
    }

    return await response.json();

  } catch (error) {
    console.error("Error:", error);
    return [];
  }
}

// ===============================
// 2. Mostrar catálogo
// ===============================
function mostrarCatalogo(productos) {
  const catalogo = document.getElementById("catalogo");

  if (!productos.length) {
    catalogo.innerHTML = "<p class='text-danger'>No se pudieron cargar productos</p>";
    return;
  }

  // 👉 Mejor rendimiento: usar map + join en vez de +=
  catalogo.innerHTML = productos.map(p => `
    <div class="col-md-3 mb-4">
      <div class="card h-100 shadow-sm">

        <img src="${p.image}" class="card-img-top img-producto">

        <div class="card-body d-flex flex-column">
          <h6>${p.title}</h6>
          <p class="fw-bold text-success">$${p.price}</p>

          <button class="btn btn-primary mt-auto ver-detalles" data-id="${p.id}">
            Ver detalles
          </button>
        </div>

      </div>
    </div>
  `).join("");
}

// ===============================
// 3. Mostrar ofertas
// ===============================
function mostrarOfertas(productos) {
  const ofertas = document.getElementById("ofertas");

  if (productos.length < 7) {
    ofertas.innerHTML = "<p>No hay ofertas disponibles</p>";
    return;
  }

  const seleccionados = [productos[0], productos[3], productos[6]];

  ofertas.innerHTML = seleccionados.map(p => `
    <div class="col-md-4 mb-4">
      <div class="card border-danger h-100 shadow">

        <div class="card-body text-center">
          <span class="badge bg-danger mb-2">Oferta</span>

          <img src="${p.image}" class="img-oferta">

          <h6>${p.title}</h6>
          <p class="text-danger fw-bold">$${p.price}</p>

          <button class="btn btn-outline-danger ver-detalles" data-id="${p.id}">
            Ver más
          </button>
        </div>

      </div>
    </div>
  `).join("");
}

// ===============================
// 4. Carrusel
// ===============================
function mostrarCarrusel(productos) {
  const carrusel = document.getElementById("carrusel");

  if (!productos.length) {
    carrusel.innerHTML = "<p>No hay productos</p>";
    return;
  }

  const random = [...productos]
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  carrusel.innerHTML = `
    <div id="carouselTienda" class="carousel slide">

      <div class="carousel-inner">
        ${random.map((p, i) => `
          <div class="carousel-item ${i === 0 ? "active" : ""}">
            <img src="${p.image}" class="d-block w-100 img-carrusel">

            <div class="carousel-caption bg-dark bg-opacity-75 rounded">
              <h5>${p.title}</h5>

              <button class="btn btn-light ver-detalles" data-id="${p.id}">
                Ver producto
              </button>
            </div>
          </div>
        `).join("")}
      </div>

      <button class="carousel-control-prev"
        data-bs-target="#carouselTienda" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>

      <button class="carousel-control-next"
        data-bs-target="#carouselTienda" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>

    </div>
  `;
}

// ===============================
// 5. Modal detalles
// ===============================
async function mostrarDetalles(id) {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    const p = await res.json();

    document.getElementById("modalContenido").innerHTML = `
      <div class="modal-header">
        <h5>${p.title}</h5>
        <button class="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <div class="modal-body text-center">
        <img src="${p.image}" class="img-modal">

        <p class="mt-3">${p.description}</p>

        <p><strong>Precio:</strong> $${p.price}</p>
        <p><strong>Categoría:</strong> ${p.category}</p>
        <p><strong>Rating:</strong> ⭐ ${p.rating.rate}</p>
      </div>
    `;

    new bootstrap.Modal(document.getElementById("modalProducto")).show();

  } catch (error) {
    console.error("Error:", error);
  }
}

// ===============================
// 6. Eventos (MEJOR que onclick inline)
// ===============================
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("ver-detalles")) {
    const id = e.target.dataset.id;
    mostrarDetalles(id);
  }
});

// ===============================
// 7. Inicializar
// ===============================
document.addEventListener("DOMContentLoaded", async () => {
  const productos = await obtenerProductos();

  console.log(productos);

  mostrarCatalogo(productos);
  mostrarOfertas(productos);
  mostrarCarrusel(productos);
});