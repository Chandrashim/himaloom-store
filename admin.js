(() => {
  "use strict";

  const loginPanel = document.getElementById("admin-login-panel");
  const dashboard = document.getElementById("admin-dashboard");
  const loginMessage = document.getElementById("admin-login-message");
  const message = document.getElementById("admin-message");
  const productList = document.getElementById("product-admin-list");
  const categoryList = document.getElementById("category-admin-list");
  const collectionList = document.getElementById("collection-admin-list");
  const orderList = document.getElementById("order-admin-list");
  const productForm = document.getElementById("product-editor");
  const categoryForm = document.getElementById("category-editor");
  const collectionForm = document.getElementById("collection-editor");
  let products = [];
  let categories = [];
  let collections = [];
  let currentAdmin = null;

  const escapeHtml = (value) => String(value == null ? "" : value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");

  async function request(path, options = {}) {
    const response = await fetch(path, {
      method: options.method || "GET",
      credentials: "same-origin",
      headers: options.body ? { "Content-Type": "application/json" } : {},
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    let data = {};
    try { data = await response.json(); } catch {}
    if (!response.ok) throw new Error(data.error || "The request could not be completed.");
    return data;
  }

  function showMessage(node, text, isError = false) {
    node.textContent = text;
    node.hidden = !text;
    node.classList.toggle("is-error", isError);
    node.classList.toggle("is-success", !isError);
  }

  function showAdmin(customer) {
    if (!customer || customer.role !== "admin") {
      loginPanel.hidden = false;
      dashboard.hidden = true;
      if (customer) showMessage(loginMessage, "This account does not have administrator access.", true);
      return;
    }
    currentAdmin = customer;
    loginPanel.hidden = true;
    dashboard.hidden = false;
    document.getElementById("admin-welcome").textContent = `Signed in as ${customer.email}.`;
    loadDashboard();
  }

  async function loadDashboard() {
    try {
      const [productResponse, categoryResponse, collectionResponse, orderResponse, settingsResponse] = await Promise.all([
        request("/api/admin/products?limit=100"),
        request("/api/admin/categories"),
        request("/api/admin/collections"),
        request("/api/admin/orders"),
        request("/api/admin/settings")
      ]);
      products = productResponse.items || [];
      categories = categoryResponse.items || [];
      collections = collectionResponse.items || [];
      populateCategorySelects();
      renderProducts(products);
      renderCategories();
      renderCollections();
      renderOrders(orderResponse.items || []);
      renderSettings(settingsResponse.settings || {}, settingsResponse.integrations || {});
      showMessage(message, "", false);
    } catch (error) {
      showMessage(message, error.message, true);
    }
  }

  function populateCategorySelects(selected = "") {
    const roots = categories.filter((category) => category.active);
    const productCategory = document.getElementById("product-category");
    productCategory.innerHTML = roots.map((category) =>
      `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name.en || category.id)}</option>`
    ).join("");
    const parentSelect = document.getElementById("category-parent");
    parentSelect.innerHTML = `<option value="">Top-level category</option>${roots.map((category) =>
      `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name.en || category.id)}</option>`
    ).join("")}`;
    if (selected) productCategory.value = selected;
    updateSubcategories();
  }

  function updateSubcategories(selected = "") {
    const categoryId = document.getElementById("product-category").value;
    const category = categories.find((item) => item.id === categoryId);
    const select = document.getElementById("product-subcategory");
    select.innerHTML = `<option value="">None</option>${(category?.subcategories || []).filter((item) => item.active).map((item) =>
      `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name.en || item.id)}</option>`
    ).join("")}`;
    if (selected) select.value = selected;
  }

  function renderProducts(items) {
    if (!items.length) {
      productList.innerHTML = `<p class="admin-empty">No catalog entries match this search.</p>`;
      return;
    }
    productList.innerHTML = items.map((product) => `<article class="admin-record">
      <div><strong>${escapeHtml(product.name.en || product.id)}</strong><span>${escapeHtml(product.status)} · ${escapeHtml(product.categoryName.en || product.category)} · ${escapeHtml(product.currency)} ${Number(product.priceUSD).toFixed(2)}</span></div>
      <div class="admin-record-actions"><button class="button button-secondary button-small" type="button" data-edit-product="${escapeHtml(product.id)}">Edit</button>
      <button class="remove-link" type="button" data-archive-product="${escapeHtml(product.id)}">Archive</button></div>
    </article>`).join("");
  }

  function renderCategories() {
    categoryList.innerHTML = categories.map((category) => `<article class="admin-record">
      <div><strong>${escapeHtml(category.name.en || category.id)}${category.active ? "" : " · archived"}</strong><span>Department · display order ${Number(category.sortOrder) || 0}</span></div>
      <div class="admin-record-actions"><button class="button button-secondary button-small" type="button" data-edit-category="${escapeHtml(category.id)}">Edit</button>${category.active ? `<button type="button" class="remove-link" data-archive-category="${escapeHtml(category.id)}">Archive</button>` : ""}</div>
      ${(category.subcategories || []).map((child) => `<div class="admin-child-record"><span>↳ ${escapeHtml(child.name.en || child.id)}${child.active ? "" : " · archived"}</span><span><button type="button" class="remove-link" data-edit-category="${escapeHtml(child.id)}">Edit</button>${child.active ? ` <button type="button" class="remove-link" data-archive-category="${escapeHtml(child.id)}">Archive</button>` : ""}</span></div>`).join("")}
    </article>`).join("") || `<p class="admin-empty">No categories yet.</p>`;
  }

  function renderCollections() {
    document.getElementById("collection-products").innerHTML = products.map((product) =>
      `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name.en || product.id)} · ${escapeHtml(product.status)}</option>`
    ).join("");
    collectionList.innerHTML = collections.map((collection) => `<article class="admin-record">
      <div><strong>${escapeHtml(collection.name.en || collection.id)}${collection.active ? "" : " · archived"}</strong>
      <span>${escapeHtml(collection.slug)} · ${collection.products.length} product(s)</span></div>
      <div class="admin-record-actions"><button class="button button-secondary button-small" type="button" data-edit-collection="${escapeHtml(collection.id)}">Edit</button>
      ${collection.active ? `<button class="remove-link" type="button" data-archive-collection="${escapeHtml(collection.id)}">Archive</button>` : ""}</div>
    </article>`).join("") || `<p class="admin-empty">No collections yet.</p>`;
  }

  function renderOrders(items) {
    if (!items.length) {
      orderList.innerHTML = `<p class="admin-empty">No orders have been created. Checkout is not connected; this is not a live order system.</p>`;
      return;
    }
    orderList.innerHTML = items.map((order) => `<article class="admin-record order-admin-record">
      <div><strong>${escapeHtml(order.id)} · ${escapeHtml(order.status)}</strong><span>${escapeHtml(order.createdAt)} · ${escapeHtml(order.items.length)} line item(s) · ${escapeHtml(order.currency)} ${Number(order.total).toFixed(2)} · ${escapeHtml(order.email)}</span></div>
      <details><summary>Customer and order details</summary>
        <p>Payment: ${escapeHtml(order.paymentStatus)} · Fulfillment: ${escapeHtml(order.fulfillmentStatus)}</p>
        <p>Deliver to: ${escapeHtml([order.shippingAddress.firstName, order.shippingAddress.lastName, order.shippingAddress.line1, order.shippingAddress.city, order.shippingAddress.postalCode, order.shippingAddress.countryCode].filter(Boolean).join(", ") || "Not recorded")}</p>
        ${order.items.map((item) => `<p>${escapeHtml(item.name)}${item.variant ? ` · ${escapeHtml(item.variant)}` : ""} × ${Number(item.quantity)} · ${escapeHtml(order.currency)} ${Number(item.unitPrice).toFixed(2)}</p>`).join("")}
        <p>Supplier reference: ${escapeHtml(order.supplierReference || "Not set")}</p>
      </details>
      <div class="admin-record-actions">
        <select aria-label="Order status for ${escapeHtml(order.id)}" data-order-status="${escapeHtml(order.id)}"><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="processing">Processing</option><option value="cancelled">Cancelled</option><option value="refunded">Refunded</option><option value="complete">Complete</option></select>
        <select aria-label="Fulfillment status for ${escapeHtml(order.id)}" data-fulfillment-status="${escapeHtml(order.id)}"><option value="unfulfilled">Unfulfilled</option><option value="pending">Pending</option><option value="processing">Processing</option><option value="fulfilled">Fulfilled</option><option value="cancelled">Cancelled</option><option value="returned">Returned</option></select>
        <button class="button button-small" data-save-order="${escapeHtml(order.id)}" type="button">Update</button>
      </div>
    </article>`).join("");
    items.forEach((order) => {
      const select = orderList.querySelector(`[data-order-status="${CSS.escape(order.id)}"]`);
      const fulfillment = orderList.querySelector(`[data-fulfillment-status="${CSS.escape(order.id)}"]`);
      if (select) select.value = order.status;
      if (fulfillment) fulfillment.value = order.fulfillmentStatus;
    });
  }

  function renderSettings(settings, integrations) {
    document.getElementById("settings-json").value = JSON.stringify(settings, null, 2);
    document.getElementById("integration-status").innerHTML = Object.entries(integrations).map(([name, status]) =>
      `<article class="trust-card"><h3>${escapeHtml(name)}</h3><p>${escapeHtml(status === "configured" ? "SMTP details found on the server. Test delivery before launch." : "Not connected or not configured.")}</p></article>`
    ).join("");
  }

  function resetProductForm() {
    productForm.reset();
    productForm.elements.id.value = "";
    productForm.elements.priceUSD.value = "0";
    productForm.elements.inventory.value = "0";
    productForm.elements.sample.checked = true;
    productForm.elements.status.value = "draft";
    document.getElementById("product-editor-title").textContent = "Add a product";
    updateSubcategories();
  }

  function editProduct(id) {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    productForm.elements.id.value = product.id;
    productForm.elements.name.value = product.name?.en || "";
    productForm.elements.slug.value = product.slug || "";
    populateCategorySelects(product.category);
    updateSubcategories(product.subcategory);
    productForm.elements.priceUSD.value = product.priceUSD;
    productForm.elements.status.value = product.status || "draft";
    productForm.elements.description.value = product.description?.en || "";
    productForm.elements.specifications.value = product.specifications?.en || "";
    productForm.elements.care.value = product.care?.en || "";
    productForm.elements.gallery.value = (product.gallery || []).join(", ");
    productForm.elements.alt.value = product.alt?.en || "";
    productForm.elements.options.value = product.variants?.options?.join(", ") || "";
    productForm.elements.sku.value = product.sku || "";
    productForm.elements.inventory.value = product.inventoryPerVariant ?? 0;
    productForm.elements.sortOrder.value = product.sortOrder || 0;
    productForm.elements.supplier.value = product.supplier || "";
    productForm.elements.supplierSku.value = product.supplierSku || "";
    productForm.elements.fulfillmentStatus.value = product.fulfillmentStatus || "unconfigured";
    productForm.elements.sample.checked = Boolean(product.sample);
    productForm.elements.featured.checked = Boolean(product.featured);
    document.getElementById("product-editor-title").textContent = `Edit: ${product.name?.en || id}`;
    productForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function editCategory(id) {
    const category = categories.find((item) => item.id === id) ||
      categories.flatMap((item) => item.subcategories || []).find((item) => item.id === id);
    if (!category) return;
    categoryForm.elements.id.value = category.id;
    categoryForm.elements.name.value = category.name?.en || "";
    categoryForm.elements.description.value = category.description?.en || "";
    categoryForm.elements.parentId.value = category.parentId || "";
    categoryForm.elements.icon.value = category.icon || "spark";
    categoryForm.elements.sortOrder.value = category.sortOrder || 0;
    categoryForm.elements.active.checked = Boolean(category.active);
    document.getElementById("category-editor-title").textContent = `Edit: ${category.name?.en || id}`;
    categoryForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function editCollection(id) {
    const collection = collections.find((item) => item.id === id);
    if (!collection) return;
    collectionForm.elements.id.value = collection.id;
    collectionForm.elements.name.value = collection.name?.en || "";
    collectionForm.elements.slug.value = collection.slug || "";
    collectionForm.elements.description.value = collection.description?.en || "";
    collectionForm.elements.sortOrder.value = collection.sortOrder || 0;
    collectionForm.elements.active.checked = Boolean(collection.active);
    [...collectionForm.elements.products.options].forEach((option) => {
      option.selected = collection.products.includes(option.value);
    });
    document.getElementById("collection-editor-title").textContent = `Edit: ${collection.name?.en || id}`;
    collectionForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.getElementById("admin-login").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      const data = await request("/api/auth/login", {
        method: "POST",
        body: { email: form.elements.email.value, password: form.elements.password.value, cart: [], cartOwner: "" }
      });
      if (data.customer?.role !== "admin") {
        await request("/api/auth/logout", { method: "POST", body: {} });
        throw new Error("This account does not have administrator access.");
      }
      showMessage(loginMessage, "", false);
      form.reset();
      showAdmin(data.customer);
    } catch (error) {
      showMessage(loginMessage, error.message || "Sign in is unavailable. Start the store server.", true);
    }
  });

  document.getElementById("admin-sign-out").addEventListener("click", async () => {
    try { await request("/api/auth/logout", { method: "POST", body: {} }); } catch {}
    currentAdmin = null;
    showAdmin(null);
  });

  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-tab]").forEach((tab) => tab.removeAttribute("aria-current"));
    document.querySelectorAll("[data-panel]").forEach((panel) => { panel.hidden = panel.dataset.panel !== button.dataset.tab; });
    button.setAttribute("aria-current", "page");
  }));

  document.getElementById("product-category").addEventListener("change", () => updateSubcategories());
  document.getElementById("new-product").addEventListener("click", resetProductForm);
  document.getElementById("cancel-product-edit").addEventListener("click", resetProductForm);
  document.getElementById("cancel-category-edit").addEventListener("click", () => {
    categoryForm.reset();
    categoryForm.elements.id.value = "";
    document.getElementById("category-editor-title").textContent = "Add a category";
  });
  document.getElementById("cancel-collection-edit").addEventListener("click", () => {
    collectionForm.reset();
    collectionForm.elements.id.value = "";
    document.getElementById("collection-editor-title").textContent = "Add a collection";
  });

  document.getElementById("product-admin-search").addEventListener("input", async (event) => {
    try {
      const data = await request(`/api/admin/products?limit=100&q=${encodeURIComponent(event.target.value)}`);
      renderProducts(data.items || []);
    } catch (error) { showMessage(message, error.message, true); }
  });

  productList.addEventListener("click", async (event) => {
    const edit = event.target.closest("[data-edit-product]");
    const archive = event.target.closest("[data-archive-product]");
    if (edit) editProduct(edit.dataset.editProduct);
    if (archive && window.confirm("Archive this product? It will no longer appear in the storefront.")) {
      try {
        await request(`/api/admin/products/${encodeURIComponent(archive.dataset.archiveProduct)}`, { method: "DELETE", body: {} });
        await loadDashboard();
        showMessage(message, "Product archived.");
      } catch (error) { showMessage(message, error.message, true); }
    }
  });

  categoryList.addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-category]");
    const archive = event.target.closest("[data-archive-category]");
    if (edit) editCategory(edit.dataset.editCategory);
    if (archive && window.confirm("Archive this category?")) {
      request(`/api/admin/categories/${encodeURIComponent(archive.dataset.archiveCategory)}`, { method: "DELETE", body: {} })
        .then(loadDashboard).then(() => showMessage(message, "Category archived."))
        .catch((error) => showMessage(message, error.message, true));
    }
  });

  collectionList.addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-collection]");
    const archive = event.target.closest("[data-archive-collection]");
    if (edit) editCollection(edit.dataset.editCollection);
    if (archive && window.confirm("Archive this collection?")) {
      request(`/api/admin/collections/${encodeURIComponent(archive.dataset.archiveCollection)}`, { method: "DELETE", body: {} })
        .then(loadDashboard).then(() => showMessage(message, "Collection archived."))
        .catch((error) => showMessage(message, error.message, true));
    }
  });

  productForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const id = values.id;
    const imageList = values.gallery.split(",").map((value) => value.trim()).filter(Boolean);
    const optionList = values.options.split(",").map((value) => value.trim()).filter(Boolean);
    const body = {
      id: id || undefined,
      slug: values.slug,
      name: { en: values.name },
      category: values.category,
      subcategory: values.subcategory,
      priceUSD: values.priceUSD,
      status: values.status,
      description: { en: values.description },
      specifications: { en: values.specifications },
      care: { en: values.care },
      gallery: imageList,
      alt: { en: values.alt },
      variants: optionList.length ? { options: optionList } : null,
      sku: values.sku,
      inventory: Number(values.inventory || 0),
      sortOrder: Number(values.sortOrder || 0),
      supplier: values.supplier,
      supplierSku: values.supplierSku,
      fulfillmentStatus: values.fulfillmentStatus,
      sample: form.elements.sample.checked,
      featured: form.elements.featured.checked
    };
    try {
      await request(id ? `/api/admin/products/${encodeURIComponent(id)}` : "/api/admin/products", {
        method: id ? "PATCH" : "POST", body
      });
      await loadDashboard();
      resetProductForm();
      showMessage(message, "Product saved.");
    } catch (error) { showMessage(message, error.message, true); }
  });

  categoryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const id = values.id;
    const body = {
      id: id || undefined,
      name: { en: values.name },
      description: { en: values.description },
      parentId: values.parentId || null,
      icon: values.icon,
      sortOrder: Number(values.sortOrder || 0),
      active: form.elements.active.checked
    };
    try {
      await request(id ? `/api/admin/categories/${encodeURIComponent(id)}` : "/api/admin/categories", {
        method: id ? "PATCH" : "POST", body
      });
      await loadDashboard();
      form.reset();
      form.elements.id.value = "";
      showMessage(message, "Category saved.");
    } catch (error) { showMessage(message, error.message, true); }
  });

  collectionForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const id = values.id;
    const body = {
      id: id || undefined,
      slug: values.slug,
      name: { en: values.name },
      description: { en: values.description },
      sortOrder: Number(values.sortOrder || 0),
      active: form.elements.active.checked,
      products: [...form.elements.products.selectedOptions].map((option) => option.value)
    };
    try {
      await request(id ? `/api/admin/collections/${encodeURIComponent(id)}` : "/api/admin/collections", {
        method: id ? "PATCH" : "POST", body
      });
      await loadDashboard();
      form.reset();
      form.elements.id.value = "";
      document.getElementById("collection-editor-title").textContent = "Add a collection";
      showMessage(message, "Collection saved.");
    } catch (error) { showMessage(message, error.message, true); }
  });

  orderList.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-save-order]");
    if (!button) return;
    const id = button.dataset.saveOrder;
    const select = orderList.querySelector(`[data-order-status="${CSS.escape(id)}"]`);
    const fulfillment = orderList.querySelector(`[data-fulfillment-status="${CSS.escape(id)}"]`);
    try {
      await request(`/api/admin/orders/${encodeURIComponent(id)}`, {
        method: "PATCH", body: { status: select.value, fulfillmentStatus: fulfillment.value }
      });
      await loadDashboard();
      showMessage(message, "Order status updated.");
    } catch (error) { showMessage(message, error.message, true); }
  });

  document.getElementById("settings-editor").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const settings = JSON.parse(document.getElementById("settings-json").value);
      await request("/api/admin/settings", { method: "PATCH", body: { settings } });
      showMessage(message, "Store settings saved.");
    } catch (error) { showMessage(message, error.message || "Settings must be valid JSON.", true); }
  });

  request("/api/auth/me").then((data) => {
    if (data.customer) showAdmin(data.customer);
  }).catch(() => {});
})();
