// ── Sample data ─────────────────────────────────────────────────
  let products = [
    { id:1, name:"Wireless Headphones", sku:"WH-001", category:"Electronics", price:79.99,  qty:42, thresh:5 },
    { id:2, name:"Mechanical Keyboard",  sku:"KB-204", category:"Electronics", price:129.00, qty:3,  thresh:5 },
    { id:3, name:"USB-C Hub 7-Port",     sku:"HB-07C", category:"Electronics", price:34.50,  qty:0,  thresh:3 },
    { id:4, name:"Ergonomic Chair",      sku:"CH-ERG", category:"Furniture",   price:349.00, qty:8,  thresh:2 },
    { id:5, name:"Desk Mat XL",          sku:"DM-XL1", category:"Accessories", price:24.99,  qty:65, thresh:10 },
    { id:6, name:"Monitor Stand",        sku:"MS-002", category:"Accessories", price:49.99,  qty:2,  thresh:5 },
    { id:7, name:"Cable Organiser",      sku:"CO-001", category:"Accessories", price:9.99,   qty:120,thresh:20 },
    { id:8, name:"Webcam 1080p",         sku:"WC-108", category:"Electronics", price:59.00,  qty:0,  thresh:4 },
  ];
  let nextId    = 9;
  let editId    = null;
  let sortKey   = "name";
  let sortDir   = 1;
 
  // ── Helpers ─────────────────────────────────────────────────────
  function status(p) {
    if (p.qty === 0)          return "out";
    if (p.qty <= p.thresh)    return "low";
    return "ok";
  }
  function badgeHTML(p) {
    const s = status(p);
    const labels = { ok:"In Stock", low:"Low Stock", out:"Out of Stock" };
    return `<span class="badge badge-${s}">${labels[s]}</span>`;
  }
  function esc(s) {
    return String(s)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;")
      .replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
 
  // ── Sort ────────────────────────────────────────────────────────
  function sort(key) {
    sortDir = (sortKey === key) ? sortDir * -1 : 1;
    sortKey = key;
    render();
  }
 
  // ── Filter & sort data ──────────────────────────────────────────
  function getRows() {
    const q   = document.getElementById("search").value.toLowerCase();
    const cat = document.getElementById("filter-cat").value;
    const st  = document.getElementById("filter-status").value;
 
    return products
      .filter(p => {
        const matchQ   = !q  || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
        const matchCat = !cat || p.category === cat;
        const matchSt  = !st  || status(p) === st;
        return matchQ && matchCat && matchSt;
      })
      .sort((a, b) => {
        let av = a[sortKey], bv = b[sortKey];
        if (typeof av === "number") return (av - bv) * sortDir;
        return String(av).localeCompare(String(bv)) * sortDir;
      });
  }
 
  // ── Render ──────────────────────────────────────────────────────
  function render() {
    // Stats
    const totalVal = products.reduce((s, p) => s + p.price * p.qty, 0);
    document.getElementById("s-total").textContent = products.length;
    document.getElementById("s-value").textContent =
      "$" + totalVal.toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});
    document.getElementById("s-low").textContent  = products.filter(p => status(p) === "low").length;
    document.getElementById("s-out").textContent  = products.filter(p => status(p) === "out").length;
    document.getElementById("header-count").textContent = products.length + " products";
 
    // Category dropdown
    const cats = [...new Set(products.map(p => p.category))].sort();
    const cf   = document.getElementById("filter-cat");
    const prev = cf.value;
    cf.innerHTML = '<option value="">All Categories</option>' +
      cats.map(c => `<option${c === prev ? " selected" : ""}>${c}</option>`).join("");
 
    // Sort indicators
    ["name","category","sku","price","qty"].forEach(k => {
      const th = document.getElementById("th-" + k);
      const si = document.getElementById("si-" + k);
      if (!th || !si) return;
      th.classList.toggle("sorted", sortKey === k);
      si.textContent = sortKey === k ? (sortDir === 1 ? " ▲" : " ▼") : "";
    });
 
    // Rows
    const rows = getRows();
    const tbody = document.getElementById("tbody");
    if (!rows.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="7">No products found.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map(p => `
      <tr>
        <td>
          <div class="product-name">${esc(p.name)}</div>
          <div class="sku">${esc(p.sku)}</div>
        </td>
        <td><span class="cat-chip">${esc(p.category)}</span></td>
        <td style="color:#888;font-size:13px">${esc(p.sku)}</td>
        <td style="font-weight:600">$${p.price.toFixed(2)}</td>
        <td style="font-weight:600;color:${p.qty===0?"#dc2626":p.qty<=p.thresh?"#d97706":"#222"}">${p.qty}</td>
        <td>${badgeHTML(p)}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-edit btn-sm" onclick="openModal(${p.id})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">Delete</button>
          </div>
        </td>
      </tr>
    `).join("");
  }
 
  // ── Modal ───────────────────────────────────────────────────────
  function openModal(id) {
    editId = id || null;
    document.getElementById("modal-title").textContent = id ? "Edit Product" : "Add Product";
    const p = id ? products.find(x => x.id === id) : null;
    document.getElementById("f-name").value   = p ? p.name      : "";
    document.getElementById("f-sku").value    = p ? p.sku       : "";
    document.getElementById("f-cat").value    = p ? p.category  : "";
    document.getElementById("f-price").value  = p ? p.price     : "";
    document.getElementById("f-qty").value    = p ? p.qty       : "";
    document.getElementById("f-thresh").value = p ? p.thresh    : "5";
    ["f-name","f-sku","f-price","f-qty"].forEach(id => document.getElementById(id).classList.remove("err"));
    document.getElementById("modal-overlay").classList.add("show");
  }
  function closeModal() {
    document.getElementById("modal-overlay").classList.remove("show");
  }
 
  function saveProduct() {
    const name   = document.getElementById("f-name").value.trim();
    const sku    = document.getElementById("f-sku").value.trim();
    const cat    = document.getElementById("f-cat").value.trim() || "General";
    const price  = parseFloat(document.getElementById("f-price").value);
    const qty    = parseInt(document.getElementById("f-qty").value);
    const thresh = parseInt(document.getElementById("f-thresh").value) || 5;
 
    // Validate
    let ok = true;
    [["f-name", name], ["f-sku", sku], ["f-price", String(price)], ["f-qty", String(qty)]].forEach(([id, val]) => {
      const invalid = !val || val === "NaN";
      document.getElementById(id).classList.toggle("err", invalid);
      if (invalid) ok = false;
    });
    if (!ok) { showToast("Please fill in all required fields."); return; }
 
    if (editId) {
      const p = products.find(x => x.id === editId);
      Object.assign(p, { name, sku, category: cat, price, qty, thresh });
      showToast("Product updated.");
    } else {
      products.push({ id: nextId++, name, sku, category: cat, price, qty, thresh });
      showToast("Product added.");
    }
    closeModal();
    render();
  }
 
  // ── Delete ──────────────────────────────────────────────────────
  function deleteProduct(id) {
    const p = products.find(x => x.id === id);
    if (!confirm(`Delete "${p.name}"?`)) return;
    products = products.filter(x => x.id !== id);
    showToast("Product deleted.");
    render();
  }
 
  // ── Toast ───────────────────────────────────────────────────────
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }
 
  // ── Event listeners ─────────────────────────────────────────────
  document.getElementById("search").addEventListener("input", render);
  document.getElementById("filter-cat").addEventListener("change", render);
  document.getElementById("filter-status").addEventListener("change", render);
  document.getElementById("modal-overlay").addEventListener("click", e => {
    if (e.target === document.getElementById("modal-overlay")) closeModal();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
 
  // ── Init ────────────────────────────────────────────────────────
  render();