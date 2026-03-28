import { useState, useEffect, useCallback, createContext, useContext } from "react";

// ─── API Configuration ───────────────────────────────────────────────────────
const API = {
  catalog: "http://localhost:8081/api/catalog",
  auth: "http://localhost:8082/api/auth",
  orders: "http://localhost:8083/api/orders",
  payment: "http://localhost:8084/api/payments",
};

const apiFetch = async (url, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers };
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error || "Request failed");
  }
  return res.json();
};

// ─── Context ─────────────────────────────────────────────────────────────────
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --bg2: #111118;
    --bg3: #18181f;
    --card: #1c1c26;
    --border: #2a2a38;
    --accent: #6c63ff;
    --accent2: #ff6b6b;
    --accent3: #43e97b;
    --text: #f0f0f8;
    --text2: #9090a8;
    --text3: #5a5a72;
    --gold: #ffd166;
    --radius: 12px;
    --shadow: 0 4px 24px rgba(0,0,0,0.4);
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }
  h1,h2,h3,h4 { font-family: 'Syne', sans-serif; }

  .app { display: flex; flex-direction: column; min-height: 100vh; }

  /* NAV */
  nav {
    background: rgba(10,10,15,0.95);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    padding: 0 2rem;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 800; background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; cursor: pointer; }
  .nav-links { display: flex; align-items: center; gap: 1rem; }
  .nav-btn { background: none; border: none; color: var(--text2); cursor: pointer; padding: 0.5rem 1rem; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; transition: all 0.2s; }
  .nav-btn:hover { color: var(--text); background: var(--bg3); }
  .nav-btn.active { color: var(--accent); }
  .cart-btn { position: relative; }
  .cart-badge { position: absolute; top: -4px; right: -4px; background: var(--accent2); color: white; border-radius: 50%; width: 18px; height: 18px; font-size: 0.7rem; display: flex; align-items: center; justify-content: center; font-weight: 700; }

  /* MAIN */
  main { flex: 1; padding: 2rem; max-width: 1400px; margin: 0 auto; width: 100%; }

  /* HERO */
  .hero { text-align: center; padding: 4rem 2rem; background: radial-gradient(ellipse at center top, rgba(108,99,255,0.15) 0%, transparent 70%); border-radius: var(--radius); margin-bottom: 3rem; }
  .hero h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; margin-bottom: 1rem; }
  .hero p { color: var(--text2); font-size: 1.1rem; max-width: 500px; margin: 0 auto 2rem; }
  .hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

  /* BUTTONS */
  .btn { padding: 0.75rem 1.75rem; border-radius: 10px; border: none; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 500; cursor: pointer; transition: all 0.2s; }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: #7c74ff; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(108,99,255,0.4); }
  .btn-outline { background: transparent; color: var(--text); border: 1px solid var(--border); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: var(--accent2); color: white; }
  .btn-danger:hover { background: #ff5252; }
  .btn-success { background: var(--accent3); color: #0a0a0f; }
  .btn-success:hover { background: #32d96a; }
  .btn-sm { padding: 0.4rem 1rem; font-size: 0.85rem; }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }

  /* SEARCH & FILTERS */
  .search-bar { position: relative; margin-bottom: 1.5rem; }
  .search-bar input { width: 100%; padding: 0.9rem 1rem 0.9rem 3rem; background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 1rem; outline: none; transition: border-color 0.2s; }
  .search-bar input:focus { border-color: var(--accent); }
  .search-icon { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text3); font-size: 1.1rem; }

  .filters { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem; align-items: flex-end; }
  .filter-group { display: flex; flex-direction: column; gap: 0.4rem; }
  .filter-group label { font-size: 0.8rem; color: var(--text3); font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
  .filter-group select, .filter-group input { background: var(--card); border: 1px solid var(--border); color: var(--text); padding: 0.6rem 0.9rem; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; outline: none; transition: border-color 0.2s; cursor: pointer; }
  .filter-group select:focus, .filter-group input:focus { border-color: var(--accent); }

  /* PRODUCTS GRID */
  .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; }
  .product-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; transition: all 0.3s; cursor: pointer; }
  .product-card:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: var(--accent); }
  .product-img { width: 100%; height: 200px; object-fit: cover; background: var(--bg3); }
  .product-info { padding: 1rem; }
  .product-category { font-size: 0.75rem; color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; margin-bottom: 0.4rem; }
  .product-name { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 600; margin-bottom: 0.4rem; line-height: 1.3; }
  .product-brand { font-size: 0.8rem; color: var(--text3); margin-bottom: 0.6rem; }
  .product-rating { display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.6rem; }
  .stars { color: var(--gold); font-size: 0.85rem; }
  .rating-text { font-size: 0.8rem; color: var(--text3); }
  .product-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 0.8rem; }
  .product-price { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; color: var(--accent); }
  .stock-badge { font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 20px; }
  .in-stock { background: rgba(67,233,123,0.15); color: var(--accent3); }
  .out-stock { background: rgba(255,107,107,0.15); color: var(--accent2); }

  /* PRODUCT DETAIL */
  .product-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; max-width: 1000px; margin: 0 auto; }
  @media (max-width: 768px) { .product-detail { grid-template-columns: 1fr; } }
  .product-detail-img { width: 100%; border-radius: var(--radius); aspect-ratio: 1; object-fit: cover; background: var(--card); }
  .product-detail-info h1 { font-size: 1.8rem; margin-bottom: 0.5rem; }
  .product-detail-price { font-size: 2rem; font-weight: 700; color: var(--accent); margin: 1rem 0; }
  .product-detail-desc { color: var(--text2); line-height: 1.7; margin-bottom: 1.5rem; }
  .quantity-selector { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
  .qty-btn { background: var(--bg3); border: 1px solid var(--border); color: var(--text); width: 36px; height: 36px; border-radius: 8px; font-size: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
  .qty-btn:hover { border-color: var(--accent); color: var(--accent); }
  .qty-display { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 600; min-width: 30px; text-align: center; }

  /* REVIEWS */
  .reviews-section { margin-top: 3rem; }
  .reviews-section h2 { font-size: 1.4rem; margin-bottom: 1.5rem; }
  .review-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.25rem; margin-bottom: 1rem; }
  .review-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; }
  .reviewer-name { font-weight: 600; }
  .review-date { font-size: 0.8rem; color: var(--text3); }
  .review-comment { color: var(--text2); line-height: 1.6; font-size: 0.95rem; }

  /* CART */
  .cart-items { display: flex; flex-direction: column; gap: 1rem; }
  .cart-item { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1rem; display: flex; gap: 1rem; align-items: center; }
  .cart-item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 8px; background: var(--bg3); flex-shrink: 0; }
  .cart-item-info { flex: 1; }
  .cart-item-name { font-weight: 600; margin-bottom: 0.3rem; }
  .cart-item-price { color: var(--accent); font-family: 'Syne', sans-serif; font-weight: 700; }
  .cart-summary { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; margin-top: 1.5rem; }
  .cart-total { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 700; display: flex; justify-content: space-between; margin-bottom: 1rem; }

  /* CHECKOUT */
  .checkout-form { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; max-width: 900px; margin: 0 auto; }
  @media (max-width: 768px) { .checkout-form { grid-template-columns: 1fr; } }
  .form-section { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; }
  .form-section h3 { font-size: 1rem; font-weight: 700; margin-bottom: 1.25rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border); }
  .form-group { margin-bottom: 1rem; }
  .form-group label { display: block; font-size: 0.8rem; color: var(--text3); margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 0.05em; }
  .form-group input, .form-group select { width: 100%; background: var(--bg3); border: 1px solid var(--border); color: var(--text); padding: 0.75rem 1rem; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; outline: none; transition: border-color 0.2s; }
  .form-group input:focus, .form-group select:focus { border-color: var(--accent); }
  .payment-methods { display: flex; flex-direction: column; gap: 0.75rem; }
  .payment-option { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border: 1px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s; }
  .payment-option.selected { border-color: var(--accent); background: rgba(108,99,255,0.1); }
  .payment-option input { accent-color: var(--accent); }

  /* AUTH */
  .auth-container { max-width: 420px; margin: 4rem auto; background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 2rem; }
  .auth-container h2 { font-size: 1.6rem; margin-bottom: 0.5rem; }
  .auth-container p { color: var(--text2); margin-bottom: 1.5rem; font-size: 0.9rem; }
  .auth-tabs { display: flex; gap: 0; margin-bottom: 1.5rem; border-radius: 8px; overflow: hidden; border: 1px solid var(--border); }
  .auth-tab { flex: 1; padding: 0.6rem; background: transparent; border: none; color: var(--text2); cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
  .auth-tab.active { background: var(--accent); color: white; }

  /* ORDERS */
  .order-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.25rem; margin-bottom: 1rem; }
  .order-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem; }
  .order-id { font-family: 'Syne', sans-serif; font-weight: 700; }
  .order-status { padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600; }
  .status-NEW { background: rgba(108,99,255,0.2); color: var(--accent); }
  .status-PROCESSING { background: rgba(255,209,102,0.2); color: var(--gold); }
  .status-SHIPPED { background: rgba(67,233,123,0.2); color: var(--accent3); }
  .status-DELIVERED { background: rgba(67,233,123,0.3); color: var(--accent3); }
  .status-CANCELLED { background: rgba(255,107,107,0.2); color: var(--accent2); }
  .order-items-preview { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
  .order-item-thumb { width: 48px; height: 48px; object-fit: cover; border-radius: 6px; background: var(--bg3); }

  /* ADMIN */
  .admin-table { width: 100%; border-collapse: collapse; }
  .admin-table th { text-align: left; padding: 0.75rem 1rem; background: var(--bg3); color: var(--text3); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid var(--border); }
  .admin-table td { padding: 0.75rem 1rem; border-bottom: 1px solid var(--border); font-size: 0.9rem; }
  .admin-table tr:hover td { background: var(--bg3); }

  /* TOAST */
  .toast-container { position: fixed; bottom: 2rem; right: 2rem; display: flex; flex-direction: column; gap: 0.75rem; z-index: 1000; }
  .toast { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1rem 1.25rem; display: flex; align-items: center; gap: 0.75rem; box-shadow: var(--shadow); animation: slideIn 0.3s ease; min-width: 280px; }
  .toast.success { border-left: 3px solid var(--accent3); }
  .toast.error { border-left: 3px solid var(--accent2); }
  .toast.info { border-left: 3px solid var(--accent); }
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

  /* LOADING */
  .spinner { width: 40px; height: 40px; border: 3px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; margin: 2rem auto; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-center { display: flex; justify-content: center; padding: 4rem; }

  /* PAGE HEADER */
  .page-header { margin-bottom: 2rem; }
  .page-header h1 { font-size: 2rem; margin-bottom: 0.5rem; }
  .page-header p { color: var(--text2); }

  /* BACK BTN */
  .back-btn { background: none; border: none; color: var(--text2); cursor: pointer; display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; padding: 0.5rem; border-radius: 8px; transition: all 0.2s; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; }
  .back-btn:hover { color: var(--text); background: var(--bg3); }

  /* TABS */
  .tabs { display: flex; gap: 0.5rem; margin-bottom: 2rem; border-bottom: 1px solid var(--border); }
  .tab { background: none; border: none; color: var(--text2); padding: 0.75rem 1.25rem; cursor: pointer; font-family: 'Syne', sans-serif; font-size: 0.9rem; transition: all 0.2s; border-bottom: 2px solid transparent; margin-bottom: -1px; }
  .tab.active { color: var(--accent); border-bottom-color: var(--accent); }

  /* EMPTY STATE */
  .empty-state { text-align: center; padding: 4rem 2rem; }
  .empty-state .emoji { font-size: 3rem; margin-bottom: 1rem; }
  .empty-state h3 { font-size: 1.3rem; margin-bottom: 0.5rem; }
  .empty-state p { color: var(--text2); margin-bottom: 1.5rem; }

  /* PROFILE */
  .profile-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 2rem; max-width: 900px; }
  @media (max-width: 768px) { .profile-grid { grid-template-columns: 1fr; } }
  .profile-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; text-align: center; }
  .profile-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 1.8rem; font-weight: 700; margin: 0 auto 1rem; }
  .profile-name { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; }
  .profile-email { color: var(--text2); font-size: 0.9rem; margin-top: 0.25rem; }
  .profile-role { display: inline-block; margin-top: 0.75rem; padding: 0.25rem 0.75rem; background: rgba(108,99,255,0.2); color: var(--accent); border-radius: 20px; font-size: 0.8rem; font-weight: 600; }

  .featured-section { margin-bottom: 3rem; }
  .featured-section h2 { font-size: 1.4rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.5rem; }
  .featured-scroll { display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 0.5rem; scrollbar-width: thin; scrollbar-color: var(--border) transparent; }
  .featured-scroll .product-card { min-width: 220px; flex-shrink: 0; }

  .payment-processing { text-align: center; padding: 3rem; }
  .payment-processing .spinner { margin: 1rem auto; }

  select option { background: var(--card); }
`;

// ─── Utilities ────────────────────────────────────────────────────────────────
const formatPrice = (p) => `$${Number(p).toFixed(2)}`;
const formatDate = (d) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

const Stars = ({ rating }) => {
  const full = Math.floor(rating || 0);
  const half = (rating || 0) % 1 >= 0.5;
  return (
    <span className="stars">
      {"★".repeat(full)}
      {half ? "½" : ""}
      {"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
};

// ─── Toast ────────────────────────────────────────────────────────────────────
const ToastContainer = ({ toasts, onRemove }) => (
  <div className="toast-container">
    {toasts.map((t) => (
      <div key={t.id} className={`toast ${t.type}`} onClick={() => onRemove(t.id)}>
        <span>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"}</span>
        <span>{t.message}</span>
      </div>
    ))}
  </div>
);

// ─── Pages ────────────────────────────────────────────────────────────────────

// Catalog Page
const CatalogPage = () => {
  const { setPage, cart, setCart, addToast } = useApp();
  const [products, setProducts] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ category: "", minPrice: "", maxPrice: "", minRating: "" });

  useEffect(() => {
    Promise.all([
      apiFetch(`${API.catalog}/products/featured`),
      apiFetch(`${API.catalog}/categories`),
    ]).then(([f, c]) => { setFeatured(f); setCategories(c); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filters.category) params.set("category", filters.category);
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    if (filters.minRating) params.set("minRating", filters.minRating);
    const q = params.toString();
    apiFetch(`${API.catalog}/products${q ? "?" + q : ""}`).then(setProducts).catch(() => {});
  }, [search, filters]);

  const addToCart = (e, product) => {
    e.stopPropagation();
    setCart((prev) => {
      const ex = prev.find((i) => i.productId === product.id);
      if (ex) return prev.map((i) => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { productId: product.id, productName: product.name, productImageUrl: product.imageUrl, price: product.price, quantity: 1 }];
    });
    addToast(`${product.name} added to cart`, "success");
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div>
      <div className="hero">
        <h1>Premium Tech <span style={{ background: "linear-gradient(135deg,#6c63ff,#ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Marketplace</span></h1>
        <p>Discover the latest electronics with unbeatable prices and fast delivery</p>
        <div className="hero-btns">
          <button className="btn btn-primary" onClick={() => document.getElementById("catalog").scrollIntoView({ behavior: "smooth" })}>Shop Now</button>
          <button className="btn btn-outline" onClick={() => setPage({ name: "orders" })}>Track Orders</button>
        </div>
      </div>

      {featured.length > 0 && (
        <div className="featured-section">
          <h2>⚡ Featured Products</h2>
          <div className="featured-scroll">
            {featured.map((p) => <ProductCard key={p.id} product={p} onClick={() => setPage({ name: "product", id: p.id })} onAdd={(e) => addToCart(e, p)} />)}
          </div>
        </div>
      )}

      <div id="catalog">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>Category</label>
            <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Min Price</label>
            <input type="number" placeholder="$0" value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} style={{ width: 100 }} />
          </div>
          <div className="filter-group">
            <label>Max Price</label>
            <input type="number" placeholder="Any" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} style={{ width: 100 }} />
          </div>
          <div className="filter-group">
            <label>Min Rating</label>
            <select value={filters.minRating} onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}>
              <option value="">Any</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="4.5">4.5+</option>
            </select>
          </div>
          {(search || filters.category || filters.minPrice || filters.maxPrice || filters.minRating) && (
            <button className="btn btn-outline btn-sm" onClick={() => { setSearch(""); setFilters({ category: "", minPrice: "", maxPrice: "", minRating: "" }); }}>Clear</button>
          )}
        </div>

        <div style={{ marginBottom: "1rem", color: "var(--text3)", fontSize: "0.9rem" }}>{products.length} products found</div>
        {products.length === 0 ? (
          <div className="empty-state"><div className="emoji">📦</div><h3>No products found</h3><p>Try adjusting your filters or search query</p></div>
        ) : (
          <div className="products-grid">
            {products.map((p) => <ProductCard key={p.id} product={p} onClick={() => setPage({ name: "product", id: p.id })} onAdd={(e) => addToCart(e, p)} />)}
          </div>
        )}
      </div>
    </div>
  );
};

const ProductCard = ({ product: p, onClick, onAdd }) => (
  <div className="product-card" onClick={onClick}>
    <img className="product-img" src={p.imageUrl} alt={p.name} onError={(e) => { e.target.style.background = "var(--bg3)"; e.target.style.display = "none"; }} />
    <div className="product-info">
      <div className="product-category">{p.category}</div>
      <div className="product-name">{p.name}</div>
      <div className="product-brand">{p.brand}</div>
      <div className="product-rating">
        <Stars rating={p.rating} />
        <span className="rating-text">{p.rating} ({p.reviewCount})</span>
      </div>
      <div className="product-footer">
        <div className="product-price">{formatPrice(p.price)}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className={`stock-badge ${p.stockQuantity > 0 ? "in-stock" : "out-stock"}`}>
            {p.stockQuantity > 0 ? "In Stock" : "Out of Stock"}
          </span>
          {p.stockQuantity > 0 && <button className="btn btn-primary btn-sm" onClick={onAdd}>+</button>}
        </div>
      </div>
    </div>
  </div>
);

// Product Detail Page
const ProductPage = ({ productId }) => {
  const { setPage, setCart, addToast, user } = useApp();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch(`${API.catalog}/products/${productId}`),
      apiFetch(`${API.catalog}/products/${productId}/reviews`),
    ]).then(([p, r]) => { setProduct(p); setReviews(r); setLoading(false); }).catch(() => setLoading(false));
  }, [productId]);

  const addToCart = () => {
    setCart((prev) => {
      const ex = prev.find((i) => i.productId === product.id);
      if (ex) return prev.map((i) => i.productId === product.id ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { productId: product.id, productName: product.name, productImageUrl: product.imageUrl, price: product.price, quantity: qty }];
    });
    addToast(`${product.name} added to cart`, "success");
  };

  const submitReview = async () => {
    if (!user) { addToast("Please login to leave a review", "error"); return; }
    try {
      const r = await apiFetch(`${API.catalog}/products/${productId}/reviews`, {
        method: "POST",
        body: JSON.stringify({ ...newReview, userId: user.userId, userName: `${user.firstName} ${user.lastName}` }),
      });
      setReviews((prev) => [r, ...prev]);
      setNewReview({ rating: 5, comment: "" });
      addToast("Review submitted!", "success");
    } catch { addToast("Failed to submit review", "error"); }
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!product) return <div className="empty-state"><h3>Product not found</h3></div>;

  return (
    <div>
      <button className="back-btn" onClick={() => setPage({ name: "catalog" })}>← Back to Catalog</button>
      <div className="product-detail">
        <div>
          <img className="product-detail-img" src={product.imageUrl} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <div className="product-category">{product.category} · {product.brand}</div>
          <h1>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", margin: "0.75rem 0" }}>
            <Stars rating={product.rating} />
            <span style={{ color: "var(--text3)", fontSize: "0.9rem" }}>{product.rating} ({product.reviewCount} reviews)</span>
          </div>
          <div className="product-detail-price">{formatPrice(product.price)}</div>
          <p className="product-detail-desc">{product.description}</p>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
            <span className={`stock-badge ${product.stockQuantity > 0 ? "in-stock" : "out-stock"}`}>
              {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : "Out of Stock"}
            </span>
          </div>
          {product.stockQuantity > 0 && (
            <>
              <div className="quantity-selector">
                <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span className="qty-display">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(Math.min(product.stockQuantity, qty + 1))}>+</button>
                <span style={{ color: "var(--text3)", fontSize: "0.85rem" }}>Max: {product.stockQuantity}</span>
              </div>
              <button className="btn btn-primary" style={{ width: "100%" }} onClick={addToCart}>Add to Cart — {formatPrice(product.price * qty)}</button>
            </>
          )}
        </div>
      </div>

      <div className="reviews-section">
        <h2>Customer Reviews ({reviews.length})</h2>
        {user && (
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "1.25rem", marginBottom: "1.5rem" }}>
            <h3 style={{ marginBottom: "1rem", fontSize: "1rem" }}>Write a Review</h3>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", alignItems: "center" }}>
              <span style={{ fontSize: "0.9rem", color: "var(--text3)" }}>Rating:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => setNewReview({ ...newReview, rating: n })}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.2rem", color: n <= newReview.rating ? "var(--gold)" : "var(--text3)" }}>★</button>
              ))}
            </div>
            <textarea value={newReview.comment} onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              placeholder="Share your thoughts..." rows={3}
              style={{ width: "100%", background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text)", padding: "0.75rem", borderRadius: "8px", fontFamily: "DM Sans, sans-serif", resize: "vertical", marginBottom: "0.75rem" }} />
            <button className="btn btn-primary btn-sm" onClick={submitReview} disabled={!newReview.comment}>Submit Review</button>
          </div>
        )}
        {reviews.length === 0 ? <p style={{ color: "var(--text3)" }}>No reviews yet. Be the first!</p> : reviews.map((r) => (
          <div key={r.id} className="review-card">
            <div className="review-header">
              <div>
                <span className="reviewer-name">{r.userName}</span>
                <div><Stars rating={r.rating} /></div>
              </div>
              <span className="review-date">{formatDate(r.createdAt)}</span>
            </div>
            <p className="review-comment">{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Cart Page
const CartPage = () => {
  const { setPage, cart, setCart, user } = useApp();

  const updateQty = (productId, qty) => {
    if (qty <= 0) setCart((prev) => prev.filter((i) => i.productId !== productId));
    else setCart((prev) => prev.map((i) => i.productId === productId ? { ...i, quantity: qty } : i));
  };

  const total = cart.reduce((s, i) => s + Number(i.price) * i.quantity, 0);

  if (cart.length === 0) return (
    <div>
      <div className="page-header"><h1>Shopping Cart</h1></div>
      <div className="empty-state"><div className="emoji">🛒</div><h3>Your cart is empty</h3><p>Start shopping to add items to your cart</p>
        <button className="btn btn-primary" onClick={() => setPage({ name: "catalog" })}>Browse Products</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <div className="page-header"><h1>Shopping Cart</h1><p>{cart.length} item{cart.length !== 1 ? "s" : ""}</p></div>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.productId} className="cart-item">
            <img className="cart-item-img" src={item.productImageUrl} alt={item.productName} />
            <div className="cart-item-info">
              <div className="cart-item-name">{item.productName}</div>
              <div className="cart-item-price">{formatPrice(item.price)}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <button className="qty-btn" onClick={() => updateQty(item.productId, item.quantity - 1)}>−</button>
              <span className="qty-display">{item.quantity}</span>
              <button className="qty-btn" onClick={() => updateQty(item.productId, item.quantity + 1)}>+</button>
              <span style={{ color: "var(--accent)", fontFamily: "Syne", fontWeight: 700, minWidth: 70, textAlign: "right" }}>{formatPrice(Number(item.price) * item.quantity)}</span>
              <button onClick={() => updateQty(item.productId, 0)} style={{ background: "none", border: "none", color: "var(--accent2)", cursor: "pointer", fontSize: "1.1rem" }}>✕</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="cart-total"><span>Total</span><span style={{ color: "var(--accent)" }}>{formatPrice(total)}</span></div>
        <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => {
          if (!user) { setPage({ name: "auth" }); return; }
          setPage({ name: "checkout" });
        }}>
          {user ? "Proceed to Checkout" : "Login to Checkout"}
        </button>
        <button className="btn btn-outline" style={{ width: "100%", marginTop: "0.75rem" }} onClick={() => setPage({ name: "catalog" })}>Continue Shopping</button>
      </div>
    </div>
  );
};

// Checkout Page
const CheckoutPage = () => {
  const { cart, setCart, user, setPage, addToast } = useApp();
  const [form, setForm] = useState({ address: user?.address || "", city: user?.city || "", country: user?.country || "US", paymentMethod: "CARD" });
  const [card, setCard] = useState({ number: "", holder: "", expiry: "", cvv: "" });
  const [processing, setProcessing] = useState(false);
  const total = cart.reduce((s, i) => s + Number(i.price) * i.quantity, 0);

  const placeOrder = async () => {
    if (!form.address || !form.city) { addToast("Please fill shipping details", "error"); return; }
    setProcessing(true);
    try {
      const order = await apiFetch(`${API.orders}`, {
        method: "POST",
        body: JSON.stringify({
          userId: user.userId,
          items: cart,
          shippingAddress: form.address,
          shippingCity: form.city,
          shippingCountry: form.country,
          paymentMethod: form.paymentMethod,
        }),
      });

      if (form.paymentMethod === "CARD") {
        const payment = await apiFetch(`${API.payment}/process`, {
          method: "POST",
          body: JSON.stringify({ orderId: order.id, amount: total, paymentMethod: "CARD", cardNumber: card.number, cardHolder: card.holder, expiryDate: card.expiry, cvv: card.cvv }),
        });
        await apiFetch(`${API.orders}/${order.id}/payment`, {
          method: "PUT",
          body: JSON.stringify({ paymentStatus: payment.status, transactionId: payment.transactionId }),
        });
        if (payment.status !== "COMPLETED") {
          addToast(`Payment ${payment.status.toLowerCase()}: ${payment.message}`, "error");
          setProcessing(false);
          return;
        }
      }

      setCart([]);
      addToast("Order placed successfully! 🎉", "success");
      setPage({ name: "orders" });
    } catch (e) {
      addToast(e.message || "Order failed", "error");
    } finally {
      setProcessing(false);
    }
  };

  if (processing) return (
    <div className="payment-processing">
      <div className="spinner" />
      <h3>Processing your order...</h3>
      <p style={{ color: "var(--text3)", marginTop: "0.5rem" }}>Please don't close this page</p>
    </div>
  );

  return (
    <div>
      <button className="back-btn" onClick={() => setPage({ name: "cart" })}>← Back to Cart</button>
      <div className="page-header"><h1>Checkout</h1><p>Total: <strong style={{ color: "var(--accent)" }}>{formatPrice(total)}</strong></p></div>
      <div className="checkout-form">
        <div>
          <div className="form-section" style={{ marginBottom: "1.5rem" }}>
            <h3>📦 Shipping Details</h3>
            <div className="form-group"><label>Address</label><input placeholder="123 Main Street" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            <div className="form-group"><label>City</label><input placeholder="New York" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
            <div className="form-group"><label>Country</label>
              <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                <option value="US">United States</option><option value="UK">United Kingdom</option><option value="CA">Canada</option><option value="UA">Ukraine</option><option value="DE">Germany</option>
              </select>
            </div>
          </div>

          <div className="form-section">
            <h3>💳 Payment Method</h3>
            <div className="payment-methods">
              {[{ value: "CARD", label: "💳 Credit / Debit Card" }, { value: "PAYPAL", label: "🅿️ PayPal" }, { value: "CRYPTO", label: "₿ Cryptocurrency" }].map((m) => (
                <label key={m.value} className={`payment-option ${form.paymentMethod === m.value ? "selected" : ""}`}>
                  <input type="radio" name="payment" value={m.value} checked={form.paymentMethod === m.value} onChange={() => setForm({ ...form, paymentMethod: m.value })} />
                  {m.label}
                </label>
              ))}
            </div>
            {form.paymentMethod === "CARD" && (
              <div style={{ marginTop: "1rem" }}>
                <div className="form-group"><label>Card Number</label><input placeholder="4242 4242 4242 4242" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} /></div>
                <div className="form-group"><label>Card Holder</label><input placeholder="John Doe" value={card.holder} onChange={(e) => setCard({ ...card, holder: e.target.value })} /></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div className="form-group"><label>Expiry</label><input placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} /></div>
                  <div className="form-group"><label>CVV</label><input placeholder="123" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })} /></div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="form-section" style={{ height: "fit-content" }}>
          <h3>🛍️ Order Summary</h3>
          {cart.map((item) => (
            <div key={item.productId} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", fontSize: "0.9rem" }}>
              <span style={{ color: "var(--text2)" }}>{item.productName} × {item.quantity}</span>
              <span style={{ fontWeight: 600 }}>{formatPrice(Number(item.price) * item.quantity)}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              <span>Total</span><span style={{ color: "var(--accent)" }}>{formatPrice(total)}</span>
            </div>
            <button className="btn btn-success" style={{ width: "100%" }} onClick={placeOrder}>Place Order ✓</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Auth Page
const AuthPage = () => {
  const { setUser, setPage, addToast } = useApp();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", firstName: "", lastName: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const endpoint = tab === "login" ? "login" : "register";
      const data = await apiFetch(`${API.auth}/${endpoint}`, { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      addToast(`Welcome${tab === "register" ? ", " + data.firstName : " back"}! 👋`, "success");
      setPage({ name: "catalog" });
    } catch (e) {
      addToast(e.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome to TechShop</h2>
      <p>Your premium electronics destination</p>
      <div className="auth-tabs">
        <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Sign In</button>
        <button className={`auth-tab ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")}>Sign Up</button>
      </div>
      {tab === "register" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="form-group"><label>First Name</label><input placeholder="John" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></div>
          <div className="form-group"><label>Last Name</label><input placeholder="Doe" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /></div>
        </div>
      )}
      <div className="form-group"><label>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
      <div className="form-group"><label>Password</label><input type="password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
      {tab === "register" && <div className="form-group"><label>Phone (optional)</label><input placeholder="+1234567890" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>}
      <button className="btn btn-primary" style={{ width: "100%" }} onClick={submit} disabled={loading}>
        {loading ? "..." : tab === "login" ? "Sign In" : "Create Account"}
      </button>
      <div style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.85rem", color: "var(--text3)" }}>
        Demo: user@shop.com / user123
      </div>
    </div>
  );
};

// Orders Page
const OrdersPage = () => {
  const { user, setPage } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("orders");

  useEffect(() => {
    if (!user) return;
    const url = user.role === "ADMIN" ? `${API.orders}/admin/all` : `${API.orders}/user/${user.userId}`;
    apiFetch(url).then(setOrders).catch(() => {}).finally(() => setLoading(false));
  }, [user]);

  const updateStatus = async (orderId, status) => {
    try {
      const updated = await apiFetch(`${API.orders}/${orderId}/status`, { method: "PUT", body: JSON.stringify({ status }) });
      setOrders((prev) => prev.map((o) => o.id === orderId ? updated : o));
    } catch {}
  };

  if (!user) return (
    <div className="empty-state"><div className="emoji">🔐</div><h3>Login Required</h3><p>Please login to view your orders</p>
      <button className="btn btn-primary" onClick={() => setPage({ name: "auth" })}>Sign In</button>
    </div>
  );

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header"><h1>{user.role === "ADMIN" ? "Order Management" : "My Orders"}</h1></div>
      {user.role === "ADMIN" && (
        <div className="tabs">
          <button className={`tab ${tab === "orders" ? "active" : ""}`} onClick={() => setTab("orders")}>All Orders</button>
          <button className={`tab ${tab === "table" ? "active" : ""}`} onClick={() => setTab("table")}>Table View</button>
        </div>
      )}
      {orders.length === 0 ? (
        <div className="empty-state"><div className="emoji">📋</div><h3>No orders yet</h3><p>Your orders will appear here</p>
          <button className="btn btn-primary" onClick={() => setPage({ name: "catalog" })}>Start Shopping</button>
        </div>
      ) : tab === "table" && user.role === "ADMIN" ? (
        <div style={{ overflowX: "auto", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}>
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>User ID</th><th>Total</th><th>Status</th><th>Payment</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td style={{ fontFamily: "Syne", fontWeight: 700 }}>#{o.id}</td>
                  <td>{o.userId}</td>
                  <td style={{ color: "var(--accent)", fontWeight: 600 }}>{formatPrice(o.totalAmount)}</td>
                  <td><span className={`order-status status-${o.status}`}>{o.status}</span></td>
                  <td><span style={{ fontSize: "0.8rem", color: o.paymentStatus === "COMPLETED" ? "var(--accent3)" : "var(--gold)" }}>{o.paymentStatus}</span></td>
                  <td style={{ color: "var(--text3)" }}>{formatDate(o.createdAt)}</td>
                  <td>
                    <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}
                      style={{ background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text)", padding: "0.3rem 0.5rem", borderRadius: "6px", fontSize: "0.8rem" }}>
                      {["NEW","PROCESSING","SHIPPED","DELIVERED","CANCELLED"].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        orders.map((o) => (
          <div key={o.id} className="order-card">
            <div className="order-header">
              <div>
                <div className="order-id">Order #{o.id}</div>
                <div style={{ fontSize: "0.85rem", color: "var(--text3)", marginTop: "0.2rem" }}>{formatDate(o.createdAt)} · {o.items?.length || 0} items · <span style={{ color: "var(--accent)" }}>{formatPrice(o.totalAmount)}</span></div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
                <span className={`order-status status-${o.paymentStatus === "COMPLETED" ? "" : ""}${o.paymentStatus}`} style={{ background: o.paymentStatus === "COMPLETED" ? "rgba(67,233,123,0.2)" : "rgba(255,209,102,0.2)", color: o.paymentStatus === "COMPLETED" ? "var(--accent3)" : "var(--gold)", padding: "0.2rem 0.6rem", borderRadius: 20, fontSize: "0.75rem" }}>
                  💳 {o.paymentStatus}
                </span>
                <span className={`order-status status-${o.status}`}>{o.status}</span>
              </div>
            </div>
            <div className="order-items-preview">
              {o.items?.map((item, i) => <img key={i} className="order-item-thumb" src={item.productImageUrl} alt={item.productName} />)}
            </div>
            <div style={{ fontSize: "0.85rem", color: "var(--text3)" }}>📍 {o.shippingAddress}, {o.shippingCity}, {o.shippingCountry}</div>
            {user.role === "ADMIN" && (
              <div style={{ marginTop: "0.75rem" }}>
                <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}
                  style={{ background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text)", padding: "0.4rem 0.75rem", borderRadius: "8px", fontSize: "0.85rem" }}>
                  {["NEW","PROCESSING","SHIPPED","DELIVERED","CANCELLED"].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

// Profile Page
const ProfilePage = () => {
  const { user, setUser, setPage, addToast } = useApp();
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      apiFetch(`${API.auth}/profile/${user.userId}`).then(setForm).catch(() => {});
    }
  }, [user]);

  const save = async () => {
    setLoading(true);
    try {
      const updated = await apiFetch(`${API.auth}/profile/${user.userId}`, { method: "PUT", body: JSON.stringify(form) });
      setForm(updated);
      addToast("Profile updated!", "success");
    } catch { addToast("Update failed", "error"); }
    finally { setLoading(false); }
  };

  if (!user) return (
    <div className="empty-state"><div className="emoji">👤</div><h3>Not logged in</h3>
      <button className="btn btn-primary" onClick={() => setPage({ name: "auth" })}>Sign In</button>
    </div>
  );

  const initials = `${(form.firstName || "")[0] || ""}${(form.lastName || "")[0] || ""}`.toUpperCase();

  return (
    <div>
      <div className="page-header"><h1>My Profile</h1></div>
      <div className="profile-grid">
        <div>
          <div className="profile-card">
            <div className="profile-avatar">{initials}</div>
            <div className="profile-name">{form.firstName} {form.lastName}</div>
            <div className="profile-email">{form.email}</div>
            <div className="profile-role">{form.role}</div>
            <button className="btn btn-outline btn-sm" style={{ marginTop: "1.5rem", width: "100%" }} onClick={() => {
              localStorage.removeItem("token"); localStorage.removeItem("user");
              setUser(null); setPage({ name: "catalog" });
              addToast("Signed out", "info");
            }}>Sign Out</button>
          </div>
        </div>
        <div className="form-section">
          <h3>✏️ Edit Profile</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group"><label>First Name</label><input value={form.firstName || ""} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></div>
            <div className="form-group"><label>Last Name</label><input value={form.lastName || ""} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /></div>
          </div>
          <div className="form-group"><label>Phone</label><input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="form-group"><label>Address</label><input value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group"><label>City</label><input value={form.city || ""} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
            <div className="form-group"><label>Country</label><input value={form.country || ""} onChange={(e) => setForm({ ...form, country: e.target.value })} /></div>
          </div>
          <button className="btn btn-primary" onClick={save} disabled={loading}>{loading ? "Saving..." : "Save Changes"}</button>
        </div>
      </div>
    </div>
  );
};

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState({ name: "catalog" });
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; } });
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; } });
  const [toasts, setToasts] = useState([]);

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { if (user) localStorage.setItem("user", JSON.stringify(user)); else localStorage.removeItem("user"); }, [user]);

  const addToast = useCallback((message, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <AppContext.Provider value={{ page, setPage, cart, setCart, user, setUser, addToast }}>
      <style>{styles}</style>
      <div className="app">
        <nav>
          <div className="nav-logo" onClick={() => setPage({ name: "catalog" })}>⚡ TechShop</div>
          <div className="nav-links">
            <button className={`nav-btn ${page.name === "catalog" ? "active" : ""}`} onClick={() => setPage({ name: "catalog" })}>Catalog</button>
            <button className={`nav-btn cart-btn ${page.name === "cart" ? "active" : ""}`} onClick={() => setPage({ name: "cart" })}>
              🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            {user ? (
              <>
                <button className={`nav-btn ${page.name === "orders" ? "active" : ""}`} onClick={() => setPage({ name: "orders" })}>Orders</button>
                <button className={`nav-btn ${page.name === "profile" ? "active" : ""}`} onClick={() => setPage({ name: "profile" })}>
                  👤 {user.firstName}
                </button>
              </>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={() => setPage({ name: "auth" })}>Sign In</button>
            )}
          </div>
        </nav>
        <main>
          {page.name === "catalog" && <CatalogPage />}
          {page.name === "product" && <ProductPage productId={page.id} />}
          {page.name === "cart" && <CartPage />}
          {page.name === "checkout" && <CheckoutPage />}
          {page.name === "auth" && <AuthPage />}
          {page.name === "orders" && <OrdersPage />}
          {page.name === "profile" && <ProfilePage />}
        </main>
      </div>
      <ToastContainer toasts={toasts} onRemove={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </AppContext.Provider>
  );
}
