const productos = [
  { id: 1, nombre: "audiculares", precio: 50 },
  { id: 2, nombre: "mousse", precio: 25 },
  { id: 3, nombre: "teclado", precio: 30 },
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const listaDeProducto = document.getElementById(`lista-productos `);
const carritoDiv = document.getElementById("carrito");

function mostrarProductos() {
  listaDeProducto.innerHTML = ""; //limpia contentenido de la lista antes de mostrar los productos
  productos.forEach((producto) => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `<strong> ${producto.nombre}</strong>-precio: $${producto.precio}
            <button data-id="${producto.id}">agregar al carrito</button>`;
    listaDeProducto.appendChild(div);
  });
}

function mostrarCarrito() {
  carritoDiv.innerHTML = "";
  if (carrito.length === 0) {
    carritoDiv.textContent = "El carrito esta vacio";
    return;
  }
  carrito.forEach((item) => {
    const div = document.createElement("div");
    div.className = "carrito-item";
    div.innerHTML = `${item.nombre}- $${item.precio} (x ${item.cantidad})`;
    carritoDiv.appendChild(div);
  });

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );
  const totalDiv = document.createElement("div");
  totalDiv.innerHTML = `<strong>Total: $${total}</strong>`;
  carritoDiv.appendChild(totalDiv);
}

function agregarAlcarrito(id) {
  const producto = productos.find((p) => p.id === id);
  const itemEnCarrito = carrito.find((item) => item.id === id);
  if (itemEnCarrito) {
    itemEnCarrito.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

listaDeProducto.addEventListener("click", (e) => {
  if (e.target.tagname === "BUTTON") {
    const id = parseInt(e.target.getAttribute("data-id"));
    agregarAlcarrito(id);
  }
});

mostrarProductos();
mostrarCarrito();
