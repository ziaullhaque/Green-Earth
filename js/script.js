// Mobile menu
document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("hidden");
});

// Spinner helper
const manageSpinner = (status) => {
  if (status) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("card-container").classList.add("opacity-60");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("card-container").classList.remove("opacity-60");
  }
};

// cart
const cart = new Map();

function addToCart(id, name, price) {
  if (cart.has(id)) {
    cart.get(id).qty++;
  } else {
    cart.set(id, { id, name, price: Number(price), qty: 1 });
  }
  renderCart();
  alert("Added This Card");
}

function removeFromCart(id) {
  cart.delete(id);
  renderCart();
  alert("Remove This Card");
}

function clearCart() {
  cart.clear();
  renderCart();
  alert("Remove All Card");
}

function renderCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";
  let total = 0;

  for (const [id, item] of cart.entries()) {
    const sub = item.price * item.qty;
    total += sub;

    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-[#F7FFF8] p-3 rounded-lg";
    li.innerHTML = `
      <div>
        <p class="font-semibold">${item.name}</p>
        <p class="text-sm">${item.qty} × ৳${item.price.toFixed(2)}</p>
      </div>
      <div class="text-right">
        <p class="font-semibold">৳${sub.toFixed(2)}</p>
        <button class="remove-item mt-2" data-id="${item.id}">❌</button>
      </div>
    `;
    list.appendChild(li);
  }

  document.getElementById("cart-total").textContent = total.toFixed(2);
}

document.getElementById("clear-cart").addEventListener("click", clearCart);

// add / remove cart
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest(".add-to-cart");
  if (addBtn) {
    addToCart(addBtn.dataset.id, addBtn.dataset.name, addBtn.dataset.price);
  }
  if (e.target.matches(".remove-item")) {
    removeFromCart(e.target.dataset.id);
  }
});

//
const loadAllCard = () => {
  manageSpinner(true);
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((json) => displayAllCard(json.plants || []))
    .finally(() => manageSpinner(false));
};

const displayAllCard = (cards) => {
  const container = document.getElementById("card-container");
  container.innerHTML = "";
  cards.forEach((card) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="rounded-xl bg-base-100 p-3 space-y-3 shadow-lg">
        <img src="${card.image}" alt="${
      card.name
    }" class="rounded-xl w-full h-50 object-cover" />
        <div class="space-y-2">
          <h2 onclick="loadCardDetails('${
            card.id
          }')" class="card-title font-semibold text-lg cursor-pointer">${
      card.name
    }</h2>
          <p class="text-sm">${
            card.description ? card.description.slice(0, 60) : ""
          }...</p>
          <div class="flex justify-between items-center">
            <button class="border-2 border-[#CFF0DC] p-2 rounded-xl text-sm">${
              card.category || ""
            }</button>
            <p class="font-bold text-[#166534]">৳${card.price}</p>
          </div>
        </div>
        <button class="add-to-cart bg-[#00D390] py-3 rounded-full w-full text-white font-semibold"
          data-id="${card.id}" data-name="${card.name}" data-price="${
      card.price
    }">
          Add to Cart
        </button>
      </div>
    `;
    container.appendChild(div);
  });
};

const LoadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((json) => displayCategory(json.categories || []));
};

const displayCategory = (categories) => {
  const treeCategory = document.getElementById("tree-category");
  treeCategory.innerHTML = `<h2 class="inter font-semibold text-lg p-2">Categories</h2>`;
  categories.forEach((category) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <button id="category-btn-${category.id}" onclick="loadCategoryItem(${category.id})"
        class="hover:bg-[#00D390] p-3 w-full rounded-lg card-buttons text-left">
        ${category.category_name}
      </button>
    `;
    treeCategory.appendChild(div);
  });
};

const removeActive = () => {
  document
    .querySelectorAll(".card-buttons")
    .forEach((btn) => btn.classList.remove("active"));
};

const loadCategoryItem = (id) => {
  manageSpinner(true);
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((res) => res.json())
    .then((json) => {
      removeActive();
      document.getElementById(`category-btn-${id}`).classList.add("active");
      displayCategoryItems(json.plants || []);
    })
    .finally(() => manageSpinner(false));
};

const displayCategoryItems = (items) => {
  const container = document.getElementById("card-container");
  container.innerHTML = "";
  items.forEach((item) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="rounded-xl bg-base-100 p-3 space-y-3 shadow-lg">
        <img src="${item.image}" alt="${
      item.name
    }" class="rounded-xl w-full h-50 object-cover" />
        <div class="space-y-2">
          <h2 onclick="loadCardDetails('${
            item.id
          }')" class="card-title font-semibold text-lg cursor-pointer">${
      item.name
    }</h2>
          <p class="text-sm">${
            item.description ? item.description.slice(0, 60) : ""
          }...</p>
          <div class="flex justify-between items-center">
            <button class="border-2 border-[#CFF0DC] p-2 rounded-xl text-sm">${
              item.category || ""
            }</button>
            <p class="font-bold text-[#166534]">৳${item.price}</p>
          </div>
        </div>
        <button class="add-to-cart bg-[#00D390] py-3 rounded-full w-full text-white font-semibold"
          data-id="${item.id}" data-name="${item.name}" data-price="${
      item.price
    }">
          Add to Cart
        </button>
      </div>
    `;
    container.appendChild(div);
  });
};

// modal
const loadCardDetails = (id) => {
  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then((res) => res.json())
    .then((json) => displayCardDetails(json.plant || json.plants || {}));
};

const displayCardDetails = (card) => {
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
    <div class="space-y-4">
      <h1 class="text-xl font-bold">${card.name || ""}</h1>
      <img src="${card.image || ""}" alt="${
    card.name || ""
  }" class="rounded-xl w-full h-70 object-cover" />
      <h2><span class="font-semibold">Category : </span>${
        card.category || ""
      }</h2>
      <p><span class="font-semibold">Price : </span>৳${card.price || 0}</p>
      <p><span class="font-semibold">Description : </span>${
        card.description || ""
      }</p>
      <button class="add-to-cart bg-[#00D390] py-3 rounded-full w-full text-white font-semibold mt-4"
        data-id="${card.id}" data-name="${card.name}" data-price="${
    card.price
  }">
        Add to Cart
      </button>
    </div>
  `;
  document.getElementById("details_modal").showModal();
};

//
loadAllCard();
LoadCategory();

//
window.loadCategoryItem = loadCategoryItem;
window.loadCardDetails = loadCardDetails;
