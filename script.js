// Camelot Comics Store
// Los productos temáticos se administran en este array. Editá nombre, categoría,
// descripción, precio e imagen para actualizar el catálogo sin tocar el HTML.

const geekProducts = [
  { id: 1, title: "Batman: El largo Halloween", category: "Cómics", description: "Una historia clásica de misterio y crimen en Gotham.", price: 28900, image: "https://covers.openlibrary.org/b/isbn/9781401232597-L.jpg" },
  { id: 2, title: "Watchmen", category: "Cómics", description: "La novela gráfica fundamental de Alan Moore y Dave Gibbons.", price: 32500, image: "https://covers.openlibrary.org/b/isbn/9781401245252-L.jpg" },
  { id: 3, title: "Spider-Man: Blue", category: "Cómics", description: "Una emotiva historia del trepamuros de Marvel.", price: 24900, image: "https://http2.mlstatic.com/D_NQ_NP_813717-MLA53684036623_022023-O.webp" },
  { id: 4, title: "Berserk - Edición manga", category: "Manga", description: "Fantasía oscura, aventuras y una edición para coleccionar.", price: 21900, image: "https://covers.openlibrary.org/b/isbn/9781593070205-L.jpg" },
  { id: 5, title: "Akira - Volumen 1", category: "Manga", description: "El clásico de ciencia ficción creado por Katsuhiro Otomo.", price: 26500, image: "https://covers.openlibrary.org/b/isbn/9781935429005-L.jpg" },
  { id: 6, title: "El Hobbit", category: "Libros", description: "La aventura fantástica de J. R. R. Tolkien.", price: 18900, image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg" },
  { id: 7, title: "Figura de acción: Caballero de Gotham", category: "Figuras", description: "Figura articulada de colección inspirada en el vigilante de Gotham.", price: 45900, image: "https://yardratshop.com/wp-content/uploads/2026/08/01_ad29854.jpg" },
  { id: 8, title: "Figura de acción: Héroe arácnido", category: "Figuras", description: "Figura articulada para exhibir en tu colección.", price: 38900, image: "https://http2.mlstatic.com/D_NQ_NP_800109-MLB31365933997_072019-O.webp" },
  { id: 9, title: "Figura de colección: Guerrero Saiyajin", category: "Figuras", description: "Figura de colección inspirada en el universo del anime.", price: 52900, image: "https://acdn-us.mitiendanube.com/stores/007/288/131/products/1770936531669-f5277652a50f38b41c17710646524114-1024-1024.webp" },
  { id: 10, title: "Taza pixel art", category: "Accesorios", description: "Taza temática para acompañar tus sesiones de lectura y gaming.", price: 12500, image: "https://http2.mlstatic.com/D_NQ_NP_823350-MLA111660357531_052026-O.webp" },
  { id: 11, title: "Cuaderno de aventuras", category: "Accesorios", description: "Cuaderno para notas, dibujos y campañas de rol.", price: 9800, image: "https://acdn-us.mitiendanube.com/stores/783/019/products/1205247_2-4f8c4423909a9c449416998821399857-1024-1024.webp" },
  { id: 12, title: "Póster universo fantástico", category: "Accesorios", description: "Lámina decorativa para darle personalidad a tu espacio.", price: 14500, image: "https://i.pinimg.com/736x/fd/84/34/fd8434cc3ae7c0626c4d344a79ecf4c4.jpg" }
];

const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const searchProducts = document.getElementById("searchProducts");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

let cart = JSON.parse(localStorage.getItem("camelotCart") || "[]");

function formatPrice(value) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);
}

function renderProducts() {
  const category = categoryFilter.value;
  const term = searchProducts.value.trim().toLowerCase();
  const filtered = geekProducts.filter(product => {
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesSearch = `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    productGrid.innerHTML = '<div class="col-12"><p class="empty-results">No encontramos productos con esa búsqueda.</p></div>';
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <div class="col-sm-6 col-lg-4 col-xl-3">
      <article class="product-card">
        <div class="product-image-wrap">
          <img class="product-image" src="${product.image}" alt="${product.title}" loading="lazy"
            onerror="this.outerHTML='<div class=&quot;product-placeholder&quot;>${product.title.replace(/'/g, "&#39;")}</div>'">
        </div>
        <div class="product-body">
          <span class="product-category">${product.category}</span>
          <h3>${product.title}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-bottom">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="add-button" type="button" data-add="${product.id}">Agregar</button>
          </div>
        </div>
      </article>
    </div>`).join("");
}

function saveCart() {
  localStorage.setItem("camelotCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productId) {
  const item = cart.find(entry => entry.id === productId);
  if (item) item.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
}

function changeQuantity(productId, amount) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== productId);
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(entry => entry.id !== productId);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = geekProducts.find(product => product.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);

  if (!cart.length) {
    cartItems.innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = geekProducts.find(entry => entry.id === item.id);
    if (!product) return "";
    return `<div class="cart-line">
      <div><strong>${product.title}</strong><small>${formatPrice(product.price)} c/u</small>
        <div class="quantity-controls">
          <button type="button" data-minus="${product.id}" aria-label="Restar uno">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-plus="${product.id}" aria-label="Sumar uno">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${product.id}">Quitar</button>
    </div>`;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.style.overflow = "";
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
cartItems.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");
  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});
categoryFilter.addEventListener("change", renderProducts);
searchProducts.addEventListener("input", renderProducts);
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.getElementById("clearCart").addEventListener("click", () => { cart = []; saveCart(); });
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) { alert("Tu carrito está vacío."); return; }
  alert("¡Gracias por visitar Camelot! Esta es una demostración: no se procesan pagos reales.");
  cart = [];
  saveCart();
  closeCart();
});

renderProducts();
renderCart();
