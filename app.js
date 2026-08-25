/* =========================================================
   STYLEX — APP.JS
   Barcha funksiyalar
========================================================= */
const TELEGRAM_LINK = "https://t.me/+GlNeLiUvwY9kOWQy";
let cart = JSON.parse(localStorage.getItem("stylex_cart")) || [];
let favorites = JSON.parse(localStorage.getItem("stylex_favorites")) || [];
let compareList = JSON.parse(localStorage.getItem("stylex_compare")) || [];

let currentProduct = null;
let currentQuantity = 1;
let selectedSize = null;

let showFavoritesOnly = false;

/* =========================================================
   ELEMENTLAR
========================================================= */

const productsGrid = document.getElementById("productsGrid");

const categoryGrid = document.getElementById("categoryGrid");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const priceFilter = document.getElementById("priceFilter");

const sortFilter = document.getElementById("sortFilter");

const resultInfo = document.getElementById("resultInfo");

const noProducts = document.getElementById("noProducts");

const cartDrawer = document.getElementById("cartDrawer");

const favoritesDrawer = document.getElementById("favoritesDrawer");

const drawerOverlay = document.getElementById("drawerOverlay");

const productModal = document.getElementById("productModal");

const compareModal = document.getElementById("compareModal");

const orderModal = document.getElementById("orderModal");

/* =========================================================
   SAQLASH
========================================================= */

function saveData() {
  localStorage.setItem("stylex_cart", JSON.stringify(cart));

  localStorage.setItem("stylex_favorites", JSON.stringify(favorites));

  localStorage.setItem("stylex_compare", JSON.stringify(compareList));
}

/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";
}

/* =========================================================
   CATEGORY RENDER
========================================================= */

function renderCategories() {
  categoryGrid.innerHTML = "";

  categories.forEach((category) => {
    const card = document.createElement("div");

    card.className = "category-card";

    card.innerHTML = `

      <img
        src="${category.image}"
        alt="${category.name}"
        loading="lazy"
      >

      <div class="category-card-content">

        <h3>
          ${category.icon}
          ${category.name}
        </h3>

        <p>
          ${category.count} ta mahsulot
        </p>

      </div>

    `;

    card.addEventListener("click", () => {
      categoryFilter.value = category.id;

      showFavoritesOnly = false;

      renderProducts();

      document.getElementById("products").scrollIntoView({
        behavior: "smooth",
      });
    });

    categoryGrid.appendChild(card);
  });
}

/* =========================================================
   CATEGORY FILTER OPTIONS
========================================================= */

function setupCategoryFilter() {
  categories.forEach((category) => {
    const option = document.createElement("option");

    option.value = category.id;

    option.textContent = `${category.icon} ${category.name}`;

    categoryFilter.appendChild(option);
  });
}

/* =========================================================
   PRODUCT FILTER
========================================================= */

function getFilteredProducts() {
  let result = [...products];

  /* SEARCH */

  const query = searchInput.value.toLowerCase().trim();

  if (query) {
    result = result.filter((product) => {
      const text = [
        product.name,

        product.category,

        getCategoryName(product.category),

        product.color,

        product.description,
      ]
        .join(" ")
        .toLowerCase();

      return text.includes(query);
    });
  }

  /* CATEGORY */

  const category = categoryFilter.value;

  if (category !== "all") {
    result = result.filter((product) => product.category === category);
  }

  /* PRICE */

  const price = priceFilter.value;

  if (price !== "all") {
    const [min, max] = price.split("-").map(Number);

    result = result.filter(
      (product) => product.price >= min && product.price <= max,
    );
  }

  /* FAVORITES */

  if (showFavoritesOnly) {
    result = result.filter((product) => favorites.includes(product.id));
  }

  /* SORT */

  switch (sortFilter.value) {
    case "cheap":
      result.sort((a, b) => a.price - b.price);

      break;

    case "expensive":
      result.sort((a, b) => b.price - a.price);

      break;

    case "rating":
      result.sort((a, b) => b.rating - a.rating);

      break;

    case "az":
      result.sort((a, b) => a.name.localeCompare(b.name));

      break;
  }

  return result;
}

/* =========================================================
   PRODUCTS RENDER
========================================================= */

function renderProducts() {
  const result = getFilteredProducts();

  productsGrid.innerHTML = "";

  resultInfo.textContent = `${result.length} ta mahsulot topildi`;

  if (result.length === 0) {
    noProducts.hidden = false;

    return;
  }

  noProducts.hidden = true;

  result.forEach((product) => {
    productsGrid.appendChild(createProductCard(product));
  });
}

/* =========================================================
   PRODUCT CARD
========================================================= */

function createProductCard(product) {
  const card = document.createElement("article");

  card.className = "product-card";

  const isFavorite = favorites.includes(product.id);

  const isCompared = compareList.includes(product.id);

  card.innerHTML = `

    <div class="product-image">

      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <button
        class="product-favorite"
        data-favorite="${product.id}"
        title="Sevimliga qo‘shish"
      >
        ${isFavorite ? "❤️" : "🤍"}
      </button>


      <button
        class="product-compare"
        data-compare="${product.id}"
        title="Solishtirish"
      >
        ${isCompared ? "✓" : "⇄"}
      </button>

    </div>


    <div class="product-info">

      <div class="product-category">
        ${getCategoryName(product.category)}
      </div>

      <h3>
        ${product.name}
      </h3>

      <div class="rating">
        ⭐ ${product.rating}
        <span style="color:#888">
          (${product.reviews})
        </span>
      </div>


      <div class="product-bottom">

        <div class="product-price">
          ${formatPrice(product.price)}
        </div>

        <button
          class="add-cart-btn"
          data-cart="${product.id}"
          title="Savatga qo‘shish"
        >
          +
        </button>

      </div>


      <button
        class="view-product-btn"
        data-view="${product.id}"
      >
        🔍 Katta ko‘rish
      </button>

    </div>

  `;

  /* FAVORITE */

  card
    .querySelector(`[data-favorite="${product.id}"]`)
    .addEventListener("click", (event) => {
      event.stopPropagation();

      toggleFavorite(product.id);
    });

  /* COMPARE */

  card
    .querySelector(`[data-compare="${product.id}"]`)
    .addEventListener("click", (event) => {
      event.stopPropagation();

      toggleCompare(product.id);
    });

  /* CART */

  card
    .querySelector(`[data-cart="${product.id}"]`)
    .addEventListener("click", (event) => {
      event.stopPropagation();

      addToCart(product.id, 1);
    });

  /* VIEW */

  card
    .querySelector(`[data-view="${product.id}"]`)
    .addEventListener("click", () => openProductModal(product.id));

  return card;
}

/* =========================================================
   FAVORITES
========================================================= */

function toggleFavorite(id) {
  const index = favorites.indexOf(id);

  if (index === -1) {
    favorites.push(id);

    showNotification("❤️ Sevimlilarga qo‘shildi");
  } else {
    favorites.splice(index, 1);

    showNotification("Sevimlilardan olib tashlandi");
  }

  saveData();

  updateCounters();

  renderProducts();

  renderFavorites();
}

/* =========================================================
   FAVORITES DRAWER
========================================================= */

function renderFavorites() {
  const container = document.getElementById("favoriteItems");

  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id),
  );

  if (favoriteProducts.length === 0) {
    container.innerHTML = `

      <div class="no-products">

        <div>🤍</div>

        <h3>
          Sevimlilar bo‘sh
        </h3>

        <p>
          Yoqtirgan mahsulotlaringizni
          ❤️ orqali saqlang.
        </p>

      </div>

    `;

    return;
  }

  container.innerHTML = "";

  favoriteProducts.forEach((product) => {
    const item = document.createElement("div");

    item.className = "cart-item";

    item.innerHTML = `

        <img
          src="${product.image}"
          alt="${product.name}"
        >

        <div class="cart-item-info">

          <h4>
            ${product.name}
          </h4>

          <div class="cart-item-price">
            ${formatPrice(product.price)}
          </div>

          <button
            class="view-product-btn"
          >
            Ko‘rish
          </button>

        </div>

      `;

    item.querySelector(".view-product-btn").addEventListener("click", () => {
      closeFavorites();

      openProductModal(product.id);
    });

    container.appendChild(item);
  });
}

/* =========================================================
   CART
========================================================= */

function addToCart(id, quantity = 1, size = null) {
  const product = products.find((p) => p.id === id);

  if (!product) return;

  const existing = cart.find((item) => item.id === id && item.size === size);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: id,

      quantity: quantity,

      size: size,
    });
  }

  saveData();

  updateCounters();

  renderCart();

  showNotification(`🛒 ${product.name} savatga qo‘shildi`);
}

/* =========================================================
   CART RENDER
========================================================= */

function renderCart() {
  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML = `

      <div class="no-products">

        <div>🛒</div>

        <h3>
          Savat bo‘sh
        </h3>

        <p>
          Mahsulot qo‘shing.
        </p>

      </div>

    `;

    document.getElementById("cartTotal").textContent = "0 so‘m";

    return;
  }

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);

    if (!product) return;

    const itemTotal = product.price * item.quantity;

    total += itemTotal;

    const div = document.createElement("div");

    div.className = "cart-item";

    div.innerHTML = `

        <img
          src="${product.image}"
          alt="${product.name}"
        >


        <div class="cart-item-info">

          <h4>
            ${product.name}
          </h4>


          <div
            class="cart-item-price"
          >
            ${formatPrice(itemTotal)}
          </div>


          ${
            item.size
              ? `<small>
                   O‘lcham: ${item.size}
                 </small>`
              : ""
          }


          <div class="quantity">

            <button
              data-minus="${item.id}"
              data-size="${item.size || ""}"
            >
              −
            </button>


            <strong>
              ${item.quantity}
            </strong>


            <button
              data-plus="${item.id}"
              data-size="${item.size || ""}"
            >
              +
            </button>


            <button
              class="remove-item"
              data-remove="${item.id}"
              data-size="${item.size || ""}"
            >
              🗑️
            </button>

          </div>

        </div>

      `;

    container.appendChild(div);
  });

  document.getElementById("cartTotal").textContent = formatPrice(total);

  /* BUTTONS */

  container.querySelectorAll("[data-minus]").forEach((button) => {
    button.addEventListener("click", () => {
      changeCartQuantity(Number(button.dataset.minus), button.dataset.size, -1);
    });
  });

  container.querySelectorAll("[data-plus]").forEach((button) => {
    button.addEventListener("click", () => {
      changeCartQuantity(Number(button.dataset.plus), button.dataset.size, 1);
    });
  });

  container.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(Number(button.dataset.remove), button.dataset.size);
    });
  });
}

/* =========================================================
   CHANGE CART QUANTITY
========================================================= */

function changeCartQuantity(id, size, amount) {
  const item = cart.find(
    (item) => item.id === id && String(item.size || "") === String(size || ""),
  );

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(
      (cartItem) =>
        !(
          cartItem.id === id &&
          String(cartItem.size || "") === String(size || "")
        ),
    );
  }

  saveData();

  updateCounters();

  renderCart();
}

/* =========================================================
   REMOVE CART
========================================================= */

function removeFromCart(id, size) {
  cart = cart.filter(
    (item) =>
      !(item.id === id && String(item.size || "") === String(size || "")),
  );

  saveData();

  updateCounters();

  renderCart();

  showNotification("Mahsulot savatdan olib tashlandi");
}

/* =========================================================
   PRODUCT MODAL
========================================================= */

function openProductModal(id) {
  const product = products.find((p) => p.id === id);

  if (!product) return;

  currentProduct = product;

  currentQuantity = 1;

  selectedSize = product.sizes?.[0] || null;

  document.getElementById("modalProductImage").src = product.image;

  document.getElementById("modalProductCategory").textContent = getCategoryName(
    product.category,
  );

  document.getElementById("modalProductName").textContent = product.name;

  document.getElementById("modalProductRating").textContent =
    `⭐ ${product.rating} (${product.reviews} ta sharh)`;

  document.getElementById("modalProductDescription").textContent =
    product.description;

  document.getElementById("modalProductPrice").textContent = formatPrice(
    product.price,
  );

  document.getElementById("quantityValue").textContent = currentQuantity;

  renderSizes();

  productModal.classList.add("show");
}

/* =========================================================
   SIZES
========================================================= */

function renderSizes() {
  const container = document.getElementById("sizeOptions");

  if (!currentProduct || !currentProduct.sizes) {
    container.innerHTML = "";

    return;
  }

  container.innerHTML = "";

  currentProduct.sizes.forEach((size) => {
    const button = document.createElement("button");

    button.className = "size-option";

    if (size === selectedSize) {
      button.classList.add("active");
    }

    button.textContent = size;

    button.addEventListener("click", () => {
      selectedSize = size;

      renderSizes();
    });

    container.appendChild(button);
  });
}

/* =========================================================
   CLOSE PRODUCT MODAL
========================================================= */

function closeProductModal() {
  productModal.classList.remove("show");
}

/* =========================================================
   MODAL ADD TO CART
========================================================= */

document.getElementById("modalAddToCart").addEventListener("click", () => {
  if (!currentProduct) return;

  addToCart(currentProduct.id, currentQuantity, selectedSize);

  closeProductModal();
});

/* =========================================================
   MODAL QUANTITY
========================================================= */

document.getElementById("quantityMinus").addEventListener("click", () => {
  if (currentQuantity > 1) {
    currentQuantity--;
  }

  document.getElementById("quantityValue").textContent = currentQuantity;
});

document.getElementById("quantityPlus").addEventListener("click", () => {
  currentQuantity++;

  document.getElementById("quantityValue").textContent = currentQuantity;
});

/* =========================================================
   COMPARE
========================================================= */

function toggleCompare(id) {
  const index = compareList.indexOf(id);

  if (index !== -1) {
    compareList.splice(index, 1);

    showNotification("Solishtirishdan olib tashlandi");
  } else {
    if (compareList.length >= 3) {
      showNotification("⚠️ Maksimum 3 ta mahsulot!");

      return;
    }

    compareList.push(id);

    showNotification("⇄ Solishtirishga qo‘shildi");
  }

  saveData();

  renderProducts();

  renderCompare();
}

/* =========================================================
   COMPARE RENDER
========================================================= */

function renderCompare() {
  const container = document.getElementById("compareGrid");

  const compareProducts = products.filter((product) =>
    compareList.includes(product.id),
  );

  if (compareProducts.length === 0) {
    container.innerHTML = `

      <div class="no-products">

        <div>⇄</div>

        <h3>
          Mahsulot tanlanmagan
        </h3>

      </div>

    `;

    return;
  }

  container.innerHTML = "";

  compareProducts.forEach((product) => {
    const card = document.createElement("div");

    card.className = "compare-card";

    card.innerHTML = `

        <img
          src="${product.image}"
          alt="${product.name}"
        >


        <div class="compare-info">

          <h3>
            ${product.name}
          </h3>

          <p>
            <strong>Kategoriya:</strong>
            ${getCategoryName(product.category)}
          </p>

          <p>
            <strong>Narx:</strong>
            ${formatPrice(product.price)}
          </p>

          <p>
            <strong>Reyting:</strong>
            ⭐ ${product.rating}
          </p>

          <p>
            <strong>Rang:</strong>
            ${product.color}
          </p>

          <p>
            <strong>O‘lchamlar:</strong>
            ${product.sizes.join(", ")}
          </p>


          <button
            class="secondary-btn"
            data-remove-compare="${product.id}"
          >
            Olib tashlash
          </button>

        </div>

      `;

    card
      .querySelector("[data-remove-compare]")
      .addEventListener("click", () => {
        toggleCompare(product.id);
      });

    container.appendChild(card);
  });
}

/* =========================================================
   OPEN COMPARE
========================================================= */

function openCompareModal() {
  renderCompare();

  compareModal.classList.add("show");
}

function closeCompareModal() {
  compareModal.classList.remove("show");
}

/* =========================================================
   CART / FAVORITES OPEN
========================================================= */

function openCart() {
  closeFavorites();

  cartDrawer.classList.add("open");

  drawerOverlay.classList.add("show");

  renderCart();
}

function closeCart() {
  cartDrawer.classList.remove("open");

  drawerOverlay.classList.remove("show");
}

function openFavorites() {
  closeCart();

  favoritesDrawer.classList.add("open");

  drawerOverlay.classList.add("show");

  renderFavorites();
}

function closeFavorites() {
  favoritesDrawer.classList.remove("open");

  drawerOverlay.classList.remove("show");
}

/* =========================================================
   DRAWER EVENTS
========================================================= */

document.getElementById("cartBtn").addEventListener("click", openCart);

document
  .getElementById("favoritesBtn")
  .addEventListener("click", openFavorites);

drawerOverlay.addEventListener("click", () => {
  closeCart();

  closeFavorites();
});

/* =========================================================
   FAVORITES ONLY
========================================================= */

document
  .getElementById("favoritesOnlyBtn")
  .addEventListener("click", (event) => {
    showFavoritesOnly = !showFavoritesOnly;

    event.currentTarget.classList.toggle("active", showFavoritesOnly);

    renderProducts();
  });

/* =========================================================
   FILTER EVENTS
========================================================= */

searchInput.addEventListener("input", renderProducts);

categoryFilter.addEventListener("change", renderProducts);

priceFilter.addEventListener("change", renderProducts);

sortFilter.addEventListener("change", renderProducts);

/* =========================================================
   CLEAR FILTERS
========================================================= */

document.getElementById("clearFiltersBtn").addEventListener("click", () => {
  searchInput.value = "";

  categoryFilter.value = "all";

  priceFilter.value = "all";

  sortFilter.value = "default";

  showFavoritesOnly = false;

  document.getElementById("favoritesOnlyBtn").classList.remove("active");

  renderProducts();
});

/* =========================================================
   DARK MODE
========================================================= */

const savedTheme = localStorage.getItem("stylex_theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");

  document.getElementById("themeBtn").textContent = "☀️";
}

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");

  document.getElementById("themeBtn").textContent = dark ? "☀️" : "🌙";

  localStorage.setItem("stylex_theme", dark ? "dark" : "light");
});

/* =========================================================
   COUNTERS
========================================================= */

function updateCounters() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = cartCount;

  document.getElementById("favoritesCount").textContent = favorites.length;
}

/* =========================================================
   NOTIFICATION
========================================================= */

let notificationTimer;

function showNotification(message) {
  let notification = document.querySelector(".notification");

  if (!notification) {
    notification = document.createElement("div");

    notification.className = "notification";

    document.body.appendChild(notification);
  }

  notification.textContent = message;

  notification.classList.add("show");

  clearTimeout(notificationTimer);

  notificationTimer = setTimeout(() => {
    notification.classList.remove("show");
  }, 2500);
}

/* =========================================================
   ORDER MODAL
========================================================= */

function openOrderModal() {
  if (cart.length === 0) {
    showNotification("⚠️ Avval savatga mahsulot qo‘shing");

    return;
  }

  closeCart();

  orderModal.classList.add("show");
}

function closeOrderModal() {
  orderModal.classList.remove("show");
}

/* =========================================================
   ORDER FORM
========================================================= */

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);

  const name = formData.get("name");

  const phone = formData.get("phone");

  const city = formData.get("city");

  if (!name || !phone || !city) {
    showNotification("⚠️ Barcha maydonlarni to‘ldiring");

    return;
  }

  showNotification("✅ Buyurtmangiz qabul qilindi!");

  cart = [];

  saveData();

  updateCounters();

  renderCart();

  event.target.reset();

  closeOrderModal();
});

/* =========================================================
   ESC — MODALLARNI YOPISH
========================================================= */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  closeProductModal();

  closeCompareModal();

  closeOrderModal();

  closeCart();

  closeFavorites();
});

/* =========================================================
   OUTSIDE CLICK — PRODUCT MODAL
========================================================= */

productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    closeProductModal();
  }
});

compareModal.addEventListener("click", (event) => {
  if (event.target === compareModal) {
    closeCompareModal();
  }
});

orderModal.addEventListener("click", (event) => {
  if (event.target === orderModal) {
    closeOrderModal();
  }
});

/* =========================================================
   COMPARE BUTTON
========================================================= */

document.getElementById("modalCompare").addEventListener("click", () => {
  if (!currentProduct) return;

  const already = compareList.includes(currentProduct.id);

  if (!already) {
    if (compareList.length >= 3) {
      showNotification("⚠️ Maksimum 3 ta mahsulot!");

      return;
    }

    compareList.push(currentProduct.id);

    saveData();
  }

  closeProductModal();

  openCompareModal();

  renderProducts();
});

/* =========================================================
   GO TO PRODUCTS
========================================================= */

function goToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   INITIALIZATION
========================================================= */

function init() {
  renderCategories();

  setupCategoryFilter();

  renderProducts();

  renderCart();

  renderFavorites();

  renderCompare();

  updateCounters();

  console.log("🔥 STYLEX ishga tushdi!");

  console.log(`📦 ${products.length} ta mahsulot`);
}

/* =========================================================
   START
========================================================= */

document.addEventListener("DOMContentLoaded", init);
