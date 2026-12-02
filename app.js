// 1. Definición del JSON con comillas dobles, precios y detalles extendidos
const catalogoJSON = {
  "categoria": "Componentes de PC",
  "registros": [
    {
      "id": 1,
      "titulo": "Procesador AMD Ryzen 7 7800X3D",
      "descripcion": "Unidad central de procesamiento de 8 núcleos y 16 hilos con tecnología 3D V-Cache diseñada para máximo rendimiento en videojuegos.",
      "detalles": "Frecuencia base de 4.2 GHz y boost hasta 5.0 GHz. Caché total de 104 MB, socket AM5 y TDP de 120W. Incluye arquitectura Zen 4 de alta eficiencia.",
      "precio": 389.99,
      "stock": 12,
      "url": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": 2,
      "titulo": "Tarjeta Gráfica NVIDIA RTX 4070",
      "descripcion": "GPU dedicada de 12GB GDDR6X con soporte para trazado de rayos en tiempo real y aceleración por inteligencia artificial DLSS 3.",
      "detalles": "5888 núcleos CUDA, bus de memoria de 192 bits, salidas HDMI 2.1 y triple DisplayPort 1.4a. Sistema de enfriamiento de triple ventilador silencioso.",
      "precio": 599.00,
      "stock": 7,
      "url": "https://images.unsplash.com/photo-1555618568-bdf0a992c512?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      "id": 3,
      "titulo": "Memoria RAM DDR5 32GB",
      "descripcion": "Kit de 2 módulos de 16GB a 6000MHz con iluminación RGB direccionable y disipador de aluminio anodizado.",
      "detalles": "Latencia CL30 optimizada para perfiles Intel XMP 3.0 y AMD EXPO. Regulación de voltaje integrada para overclocking estable.",
      "precio": 124.50,
      "stock": 20,
      "url": "https://images.unsplash.com/photo-1727513372271-26957738f010?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      "id": 4,
      "titulo": "SSD Samsung 990 PRO NVMe 2TB",
      "descripcion": "Unidad de estado sólido M.2 PCIe 4.0 ultrarrápida para tiempos de arranque, renderizado y carga de juegos instantáneos.",
      "detalles": "Velocidades de lectura secuencial de hasta 7,450 MB/s y escritura de 6,900 MB/s. Controlador térmico niquelado de baja temperatura.",
      "precio": 169.99,
      "stock": 15,
      "url": "https://images.unsplash.com/photo-1661347561181-164994c18be3?q=80&w=1152&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
  ]
};

// 2. Pintar las tarjetas en index.html usando .map(), document.getElementById e innerHTML
function pintarTarjetas() {
  const contenedor = document.getElementById("contenedor-tarjetas");
  if (!contenedor) return;

  const tarjetasHTML = catalogoJSON.registros.map((item) => {
    return `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card product-card h-100 shadow-sm">
          <div class="img-wrapper">
            <span class="price-badge">$${item.precio.toFixed(2)}</span>
            <a href="detalle.html?id=${item.id}">
              <img src="${item.url}" class="card-img-top" alt="${item.titulo}">
            </a>
          </div>

          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold text-dark">${item.titulo}</h5>
            <p class="card-text text-muted small flex-grow-1">${item.descripcion}</p>
            
            <div class="d-grid gap-2 mt-3">
              <a href="detalle.html?id=${item.id}" class="btn btn-primary fw-semibold">
                <i class="bi bi-eye me-1"></i> Ver detalles
              </a>
              <div class="d-flex gap-2">
                <button onclick="agregarAlCarrito(${item.id})" class="btn btn-outline-success btn-sm flex-grow-1 fw-semibold">
                  <i class="bi bi-cart-plus"></i> Añadir
                </button>
                <button onclick="comprarAhora(${item.id})" class="btn btn-warning btn-sm flex-grow-1 fw-bold text-dark">
                  <i class="bi bi-lightning-fill"></i> Comprar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  contenedor.innerHTML = tarjetasHTML;
}

// 3. Pintar la vista ampliada en detalle.html según el parámetro ?id= de la URL
function pintarDetalleProducto() {
  const contenedorDetalle = document.getElementById("contenedor-detalle");
  if (!contenedorDetalle) return;

  const params = new URLSearchParams(window.location.search);
  const idProducto = parseInt(params.get("id"), 10);
  const producto = catalogoJSON.registros.find((item) => item.id === idProducto);

  if (!producto) {
    contenedorDetalle.innerHTML = `
      <div class="alert alert-danger text-center shadow-sm">
        <h4>Producto no encontrado</h4>
        <a href="index.html" class="btn btn-dark mt-2">Regresar al catálogo</a>
      </div>
    `;
    return;
  }

  contenedorDetalle.innerHTML = `
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <div class="row g-0">
        <div class="col-md-6 bg-white d-flex align-items-center p-4">
          <div class="detail-img-box w-100 shadow-sm">
            <img src="${producto.url}" class="img-fluid w-100" alt="${producto.titulo}" style="max-height: 420px; object-fit: cover;">
          </div>
        </div>
        <div class="col-md-6 p-4 p-lg-5 d-flex flex-column justify-content-center bg-white">
          <div class="mb-2">
            <span class="badge bg-info text-dark px-3 py-2 rounded-pill">${catalogoJSON.categoria}</span>
            <span class="badge bg-success-subtle text-success border border-success ms-2">
              Disponible (${producto.stock} unidades)
            </span>
          </div>
          
          <h2 class="fw-bold text-dark mt-2">${producto.titulo}</h2>
          <h3 class="text-success fw-bold my-3 display-6">$${producto.precio.toFixed(2)} <small class="fs-6 text-muted">USD</small></h3>
          
          <p class="lead fs-6 text-secondary">${producto.descripcion}</p>
          
          <div class="p-3 bg-light rounded-3 border mb-4">
            <h6 class="fw-bold text-dark mb-1"><i class="bi bi-gear-fill text-primary me-1"></i> Especificaciones Técnicas:</h6>
            <p class="mb-0 small text-muted">${producto.detalles}</p>
          </div>

          <div class="d-flex flex-column flex-sm-row gap-3">
            <button onclick="comprarAhora(${producto.id})" class="btn btn-warning btn-lg fw-bold flex-grow-1 shadow-sm">
              <i class="bi bi-bag-check-fill me-1"></i> Comprar Ahora
            </button>
            <button onclick="agregarAlCarrito(${producto.id})" class="btn btn-primary btn-lg fw-semibold flex-grow-1 shadow-sm">
              <i class="bi bi-cart-plus-fill me-1"></i> Añadir al Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 4. Lógica interactiva del Carrito de Compras (persistente entre páginas con localStorage)
function obtenerCarrito() {
  try {
    return JSON.parse(localStorage.getItem("carritoTechStore")) || [];
  } catch (e) {
    return [];
  }
}

function guardarCarrito(carrito) {
  try {
    localStorage.setItem("carritoTechStore", JSON.stringify(carrito));
  } catch (e) {}
}

function actualizarContadorCarrito() {
  const carrito = obtenerCarrito();
  const totalUnidades = carrito.reduce((acc, item) => acc + (item.cantidad || 1), 0);
  const badge = document.getElementById("contador-carrito");
  if (badge) {
    badge.textContent = totalUnidades;
  }
}

function agregarAlCarrito(id) {
  const producto = catalogoJSON.registros.find((p) => p.id === id);
  if (!producto) return;

  const carrito = obtenerCarrito();
  const existente = carrito.find((item) => item.id === id);

  if (existente) {
    existente.cantidad = (existente.cantidad || 1) + 1;
  } else {
    carrito.push({
      id: producto.id,
      titulo: producto.titulo,
      precio: producto.precio,
      url: producto.url,
      cantidad: 1
    });
  }

  guardarCarrito(carrito);
  actualizarContadorCarrito();
  pintarSeccionCarrito();
  mostrarNotificacion(`"${producto.titulo}" añadido al carrito ($${producto.precio.toFixed(2)})`);
}

function cambiarCantidad(id, delta) {
  let carrito = obtenerCarrito();
  const item = carrito.find((prod) => prod.id === id);
  if (!item) return;

  item.cantidad = (item.cantidad || 1) + delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((prod) => prod.id !== id);
  }

  guardarCarrito(carrito);
  actualizarContadorCarrito();
  pintarSeccionCarrito();
}

function eliminarDelCarrito(id) {
  const carrito = obtenerCarrito().filter((prod) => prod.id !== id);
  guardarCarrito(carrito);
  actualizarContadorCarrito();
  pintarSeccionCarrito();
}

function vaciarCarrito() {
  guardarCarrito([]);
  actualizarContadorCarrito();
  pintarSeccionCarrito();
  mostrarNotificacion("El carrito ha sido vaciado.");
}

function pintarSeccionCarrito() {
  const itemsContenedor = document.getElementById("items-carrito");
  const pieCarrito = document.getElementById("pie-carrito");
  const totalTexto = document.getElementById("total-carrito");
  if (!itemsContenedor) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    itemsContenedor.innerHTML = `
      <div class="text-center py-4 text-muted">
        <i class="bi bi-cart-x fs-1 d-block mb-2 text-secondary"></i>
        <p class="mb-2 fw-semibold">Tu carrito está vacío por ahora.</p>
        <small>Pulsa <strong>Añadir</strong> en cualquier componente para agregarlo aquí.</small>
      </div>
    `;
    if (pieCarrito) pieCarrito.style.setProperty("display", "none", "important");
    if (totalTexto) totalTexto.textContent = "$0.00";
    return;
  }

  const filasHTML = carrito.map((item) => {
    const cant = item.cantidad || 1;
    const subtotal = item.precio * cant;
    return `
      <div class="border rounded-3 p-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 bg-light">
        <div class="d-flex align-items-center gap-3">
          <img src="${item.url}" alt="${item.titulo}" class="rounded-2" style="width: 72px; height: 72px; object-fit: cover;">
          <div>
            <h6 class="fw-bold text-dark mb-1">${item.titulo}</h6>
            <small class="text-muted d-block">Precio unitario: $${item.precio.toFixed(2)}</small>
            <span class="badge bg-success-subtle text-success border border-success mt-1">
              Subtotal: $${subtotal.toFixed(2)}
            </span>
          </div>
        </div>

        <div class="d-flex align-items-center gap-2 justify-content-end">
          <button type="button" class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad(${item.id}, -1)">
            <i class="bi bi-dash"></i>
          </button>
          <span class="fw-bold px-2">${cant}</span>
          <button type="button" class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad(${item.id}, 1)">
            <i class="bi bi-plus"></i>
          </button>
          <button type="button" class="btn btn-sm btn-outline-danger ms-2" onclick="eliminarDelCarrito(${item.id})" title="Eliminar">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");

  itemsContenedor.innerHTML = filasHTML;

  const total = carrito.reduce((suma, item) => suma + item.precio * (item.cantidad || 1), 0);
  if (totalTexto) totalTexto.textContent = `$${total.toFixed(2)}`;
  if (pieCarrito) pieCarrito.style.setProperty("display", "flex", "important");
}

function verResumenCarrito() {
  window.location.href = "carrito.html";
}

function comprarAhora(id) {
  const producto = catalogoJSON.registros.find((p) => p.id === id);
  if (!producto) return;

  guardarCarrito([{
    id: producto.id,
    titulo: producto.titulo,
    precio: producto.precio,
    url: producto.url,
    cantidad: 1
  }]);
  window.location.href = "checkout.html";
}

// 5. Lógica de checkout.html
function pintarCheckout() {
  const resumenContenedor = document.getElementById("resumen-checkout");
  const totalCheckout = document.getElementById("total-checkout");
  if (!resumenContenedor) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    resumenContenedor.innerHTML = `<p class="text-muted small mb-0">No hay productos en el carrito para procesar.</p>`;
    if (totalCheckout) totalCheckout.textContent = "$0.00";
    return;
  }

  const filasHTML = carrito.map((item) => {
    const cant = item.cantidad || 1;
    const subtotal = item.precio * cant;
    return `
      <div class="d-flex justify-content-between align-items-center border-bottom pb-2">
        <div>
          <div class="fw-semibold small text-dark">${item.titulo}</div>
          <small class="text-muted">${cant} x $${item.precio.toFixed(2)}</small>
        </div>
        <span class="fw-bold text-success small">$${subtotal.toFixed(2)}</span>
      </div>
    `;
  }).join("");

  resumenContenedor.innerHTML = filasHTML;

  const total = carrito.reduce((suma, item) => suma + item.precio * (item.cantidad || 1), 0);
  if (totalCheckout) totalCheckout.textContent = `$${total.toFixed(2)}`;
}

function procesarCheckout(event) {
  event.preventDefault();
  const carrito = obtenerCarrito();
  if (carrito.length === 0) return;

  guardarCarrito([]);
  actualizarContadorCarrito();
  pintarCheckout();

  const alerta = document.getElementById("confirmacion-compra");
  if (alerta) {
    alerta.style.display = "block";
    alerta.scrollIntoView({ behavior: "smooth" });
  }
}

function mostrarNotificacion(mensaje) {
  const toastEl = document.getElementById("toastCarrito");
  const toastMsg = document.getElementById("toastMensaje");
  if (toastEl && toastMsg && window.bootstrap) {
    toastMsg.textContent = mensaje;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }
}

// 6. Inicializar al cargar el DOM
function iniciarApp() {
  pintarTarjetas();
  pintarDetalleProducto();
  pintarSeccionCarrito();
  pintarCheckout();
  actualizarContadorCarrito();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
  iniciarApp();
}