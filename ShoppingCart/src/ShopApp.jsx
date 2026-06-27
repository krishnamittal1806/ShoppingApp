import { useState, useEffect, useCallback } from "react";

const CartIcon = ({ count }) => (
  <div style={{ position: "relative", cu$or: "pointer" }}>
    <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
    {count > 0 && (
      <span style={{
        position: "absolute", top: -8, right: -8,
        background: "#ff4d4d", color: "#fff", borderRadius: "50%",
        width: 18, height: 18, fontSize: 11, fontWeight: 700,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>{count}</span>
    )}
  </div>
);

const StarIcon = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "#f59e0b" : "none"} stroke="#f59e0b" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const BackIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MinusIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);


const S = {
  app: {
    minHeight: "100vh", background: "#f8f9fa", fontFamily: "'Inter', system-ui, sans-serif",
    color: "#111827",
  },
  nav: {
    background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 24px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    height: 60, position: "sticky", top: 0, zIndex: 100,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  logo: { fontWeight: 800, fontSize: 20, color: "#111827", letterSpacing: "-0.5px" },
  logoSpan: { color: "#6366f1" },
  navRight: { display: "flex", alignItems: "center", gap: 16 },
  cartBtn: {
    background: "none", border: "none", cursor: "pointer", color: "#374151",
    display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
    borderRadius: 8, transition: "background 0.15s"
  },
  cartLabel: { fontSize: 14, fontWeight: 600 },

  listingContainer: { maxWidth: 1280, margin: "0 auto", padding: "24px 16px" },
  listingHeader: { marginBottom: 24 },
  listingTitle: { fontSize: 28, fontWeight: 800, color: "#111827", marginBottom: 4 },
  listingSubtitle: { fontSize: 14, color: "#6b7280" },
  searchBar: {
    width: "100%", padding: "10px 16px", borderRadius: 10, border: "1.5px solid #e5e7eb",
    fontSize: 14, outline: "none", background: "#fff", marginBottom: 20,
    boxSizing: "border-box",
  },
  filterRow: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 },
  filterChip: (active) => ({
    padding: "5px 14px", borderRadius: 20, border: active ? "2px solid #6366f1" : "1.5px solid #e5e7eb",
    background: active ? "#eef2ff" : "#fff", color: active ? "#4f46e5" : "#374151",
    fontSize: 13, fontWeight: active ? 600 : 400, cursor: "pointer", transition: "all 0.15s",
  }),
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff", borderRadius: 14, overflow: "hidden",
    border: "1px solid #f3f4f6", cursor: "pointer",
    transition: "transform 0.18s, box-shadow 0.18s",
    display: "flex", flexDirection: "column",
  },
  cardImg: { width: "100%", height: 180, objectFit: "cover", background: "#f3f4f6" },
  cardBody: { padding: "14px", flex: 1, display: "flex", flexDirection: "column" },
  cardCategory: {
    fontSize: 11, fontWeight: 600, color: "#6366f1", textTransform: "uppercase",
    letterSpacing: "0.5px", marginBottom: 4,
  },
  cardTitle: { fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 6, lineHeight: 1.4 },
  cardRating: { display: "flex", alignItems: "center", gap: 4, marginBottom: 10 },
  cardRatingText: { fontSize: 12, color: "#6b7280" },
  cardBottom: { display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" },
  cardPrice: { fontSize: 18, fontWeight: 800, color: "#111827" },
  cardDiscount: {
    fontSize: 11, color: "#10b981", fontWeight: 600, background: "#d1fae5",
    padding: "2px 6px", borderRadius: 4,
  },
  addBtn: {
    background: "#6366f1", color: "#fff", border: "none", borderRadius: 8,
    padding: "7px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer",
    transition: "background 0.15s",
  },

  // Product Detail
  detailContainer: { maxWidth: 1000, margin: "0 auto", padding: "24px 16px" },
  backBtn: {
    display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
    cursor: "pointer", color: "#6b7280", fontSize: 14, fontWeight: 500, marginBottom: 20, padding: 0,
  },
  detailGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, background: "#fff", borderRadius: 16, padding: 32, border: "1px solid #f3f4f6" },
  detailImgMain: { width: "100%", borderRadius: 12, objectFit: "cover", height: 360, background: "#f3f4f6" },
  detailThumbs: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" },
  thumb: (active) => ({
    width: 60, height: 60, borderRadius: 8, objectFit: "cover", cursor: "pointer",
    border: active ? "2.5px solid #6366f1" : "2px solid #e5e7eb",
  }),
  detailBadge: {
    display: "inline-block", background: "#eef2ff", color: "#4f46e5",
    fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
    textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10,
  },
  detailTitle: { fontSize: 26, fontWeight: 800, color: "#111827", marginBottom: 8 },
  detailPrice: { fontSize: 32, fontWeight: 900, color: "#111827", marginBottom: 4 },
  detailOrigPrice: { fontSize: 16, color: "#9ca3af", textDecoration: "line-through", marginLeft: 8 },
  detailSaving: { fontSize: 13, color: "#10b981", fontWeight: 600 },
  detailDesc: { fontSize: 14, color: "#6b7280", lineHeight: 1.7, margin: "14px 0" },
  detailMeta: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "14px 0" },
  metaItem: { background: "#f9fafb", borderRadius: 8, padding: "10px 12px" },
  metaLabel: { fontSize: 11, color: "#9ca3af", fontWeight: 600, marginBottom: 2 },
  metaValue: { fontSize: 13, fontWeight: 700, color: "#374151" },
  qtyRow: { display: "flex", alignItems: "center", gap: 12, margin: "16px 0" },
  qtyBtn: {
  width: 34, height: 34, borderRadius: 8, border: "1.5px solid #e5e7eb",
  background: "#f9fafb", cursor: "pointer", display: "flex", 
  alignItems: "center", justifyContent: "center", color: "#111827",
},
  qtyNum: { fontSize: 16, fontWeight: 700, minWidth: 30, textAlign: "center" },
  addToCartBtn: {
    width: "100%", padding: "14px", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer",
    transition: "background 0.15s", marginTop: 8,
  },
  reviewSection: { marginTop: 24 },
  reviewTitle: { fontSize: 16, fontWeight: 700, marginBottom: 12 },
  reviewCard: { background: "#f9fafb", borderRadius: 10, padding: "12px 14px", marginBottom: 10 },
  reviewName: { fontWeight: 600, fontSize: 13 },
  reviewComment: { fontSize: 13, color: "#6b7280", marginTop: 4 },

  // Cart
  cartContainer: { maxWidth: 900, margin: "0 auto", padding: "24px 16px" },
  cartTitle: { fontSize: 28, fontWeight: 800, marginBottom: 20 },
 cartGrid: { 
  display: "grid", 
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",  // was "1fr 340px"
  gap: 24, 
  alignItems: "start"   // add this
},
  cartItems: { display: "flex", flexDirection: "column", gap: 14 },
  cartItem: {
    background: "#fff", borderRadius: 14, padding: "16px", border: "1px solid #f3f4f6",
    display: "flex", gap: 14, alignItems: "center",
  },
  cartItemImg: { width: 80, height: 80, borderRadius: 10, objectFit: "cover", background: "#f3f4f6", flexShrink: 0 },
  cartItemInfo: { flex: 1 },
  cartItemName: { fontWeight: 700, fontSize: 14, marginBottom: 4 },
  cartItemCat: { fontSize: 11, color: "#6366f1", fontWeight: 600, textTransform: "uppercase", marginBottom: 6 },
  cartItemPrice: { fontWeight: 800, fontSize: 16, color: "#111827" },
  cartItemControls: { display: "flex", alignItems: "center", gap: 8, marginTop: 8 },
  removeBtn: {
    background: "#fee2e2", border: "none", borderRadius: 6, color: "#ef4444",
    padding: "5px 7px", cursor: "pointer", display: "flex", alignItems: "center",
  },
  billCard: {
    billCard: {
  background: "#fff", borderRadius: 14, border: "1px solid #f3f4f6",
  padding: 20, height: "fit-content",
  
},
  },
  billTitle: { fontSize: 16, fontWeight: 800, marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #f3f4f6" },
  billRow: { display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 10, color: "#374151" },
  billRowTotal: { display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800, paddingTop: 12, borderTop: "2px solid #111827", marginTop: 4 },
  billDiscount: { color: "#10b981", fontWeight: 600 },
  checkoutBtn: {
    width: "100%", padding: "14px", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer",
    marginTop: 16,
  },
  emptyCart: { textAlign: "center", padding: "60px 20px", color: "#9ca3af" },
  emptyCartTitle: { fontSize: 20, fontWeight: 700, marginBottom: 8, color: "#374151" },

  // Loader
  loader: { display: "flex", justifyContent: "center", padding: "60px", color: "#6366f1", fontSize: 16 },
  tag: {
    fontSize: 11, background: "#f3f4f6", color: "#374151", padding: "2px 8px",
    borderRadius: 4, display: "inline-block", marginRight: 4, marginBottom: 4,
  },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const Stars = ({ rating }) => (
  <div style={S.cardRating}>
    {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} filled={i <= Math.round(rating)} />)}
    <span style={S.cardRatingText}>{rating.toFixed(1)}</span>
  </div>
);

const discountedPrice = (price, pct) => price * (1 - pct / 100);

// ─── LISTING PAGE ─────────────────────────────────────────────────────────────
function ListingPage({ onProduct, cart, onAddToCart, onGoCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then(r => r.json())
      .then(d => { setProducts(d.products); setLoading(false); });
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category))).sort()];

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={S.app}>
      <nav style={S.nav}>
        <span style={S.logo}>Shop<span style={S.logoSpan}>Now</span></span>
        <div style={S.navRight}>
          <button style={S.cartBtn} onClick={onGoCart}>
            <CartIcon count={cartCount} />
            <span style={S.cartLabel}>Cart</span>
          </button>
        </div>
      </nav>
      <div style={S.listingContainer}>
        <div style={S.listingHeader}>
          <h1 style={S.listingTitle}>All Products</h1>
          <p style={S.listingSubtitle}>{filtered.length} items found</p>
        </div>
        <input
          style={S.searchBar}
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={S.filterRow}>
          {categories.map(c => (
            <button key={c} style={S.filterChip(activeCategory === c)} onClick={() => setActiveCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        {loading ? (
          <div style={S.loader}>Loading products...</div>
        ) : (
          <div style={S.grid}>
            {filtered.map(p => {
              const finalPrice = discountedPrice(p.price, p.discountPercentage);
              const inCart = cart.find(i => i.id === p.id);
              return (
                <div
                  key={p.id}
                  style={{
                    ...S.card,
                    transform: hoveredId === p.id ? "translateY(-4px)" : "none",
                    boxShadow: hoveredId === p.id ? "0 8px 24px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.04)",
                  }}
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onProduct(p.id)}
                >
                  <img src={p.thumbnail} alt={p.title} style={S.cardImg} loading="lazy" />
                  <div style={S.cardBody}>
                    <span style={S.cardCategory}>{p.category}</span>
                    <div style={S.cardTitle}>{p.title}</div>
                    <Stars rating={p.rating} />
                    <div style={S.cardBottom}>
                      <div>
                        <div style={S.cardPrice}>Rs{finalPrice.toFixed(2)}</div>
                        <div style={S.cardDiscount}>-{p.discountPercentage.toFixed(0)}% off</div>
                      </div>
                      <button
                        style={{
                          ...S.addBtn,
                          background: inCart ? "#10b981" : "#6366f1",
                        }}
                        onClick={e => { e.stopPropagation(); onAddToCart(p, 1); }}
                      >
                        {inCart ? `+1 (${inCart.qty})` : "Add"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
function ProductPage({ productId, onBack, cart, onAddToCart, onGoCart }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${productId}`)
      .then(r => r.json())
      .then(d => { setProduct(d); setLoading(false); setActiveImg(0); });
  }, [productId]);

  if (loading) return <div style={S.loader}>Loading...</div>;
  if (!product) return null;

  const finalPrice = discountedPrice(product.price, product.discountPercentage);
  const allImages = product.images?.length ? product.images : [product.thumbnail];

  const handleAdd = () => {
    onAddToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={S.app}>
      <nav style={S.nav}>
        <span style={S.logo}>Shop<span style={S.logoSpan}>Now</span></span>
        <div style={S.navRight}>
          <button style={S.cartBtn} onClick={onGoCart}>
            <CartIcon count={cartCount} />
            <span style={S.cartLabel}>Cart</span>
          </button>
        </div>
      </nav>
      <div style={S.detailContainer}>
        <button style={S.backBtn} onClick={onBack}>
          <BackIcon /> Back to Products
        </button>
        <div style={S.detailGrid}>
          {/* Left: Images */}
          <div>
            <img src={allImages[activeImg]} alt={product.title} style={S.detailImgMain} />
            {allImages.length > 1 && (
              <div style={S.detailThumbs}>
                {allImages.map((img, i) => (
                  <img key={i} src={img} alt="" style={S.thumb(activeImg === i)}
                    onClick={() => setActiveImg(i)} />
                ))}
              </div>
            )}
          </div>
          {/* Right: Info */}
          <div>
            <span style={S.detailBadge}>{product.category}</span>
            <h1 style={S.detailTitle}>{product.title}</h1>
            {product.brand && <div style={{ fontSize: 13, color: "#9ca3af", marginBottom: 8 }}>by {product.brand}</div>}
            <Stars rating={product.rating} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 10 }}>
              <span style={S.detailPrice}>${finalPrice.toFixed(2)}</span>
              <span style={S.detailOrigPrice}>${product.price.toFixed(2)}</span>
            </div>
            <div style={S.detailSaving}>You save ${(product.price - finalPrice).toFixed(2)} ({product.discountPercentage.toFixed(0)}% off)</div>
            <p style={S.detailDesc}>{product.description}</p>
            <div style={S.detailMeta}>
              {[
                ["Stock", product.stock > 0 ? `${product.stock} left` : "Out of Stock"],
                ["Status", product.availabilityStatus],
                ["Warranty", product.warrantyInformation],
                ["Shipping", product.shippingInformation],
                ["Return", product.returnPolicy],
                ["Min Order", product.minimumOrderQuantity],
              ].map(([label, val]) => (
                <div key={label} style={S.metaItem}>
                  <div style={S.metaLabel}>{label}</div>
                  <div style={S.metaValue}>{val}</div>
                </div>
              ))}
            </div>
            {product.tags && (
              <div style={{ marginBottom: 14 }}>
                {product.tags.map(t => <span key={t} style={S.tag}>#{t}</span>)}
              </div>
            )}
            <div style={S.qtyRow}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Qty:</span>
              <button style={S.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}><MinusIcon /></button>
              <span style={S.qtyNum}>{qty}</span>
              <button style={S.qtyBtn} onClick={() => setQty(q => q + 1)}><PlusIcon /></button>
            </div>
            <button style={{ ...S.addToCartBtn, background: added ? "#10b981" : "#6366f1" }} onClick={handleAdd}>
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews?.length > 0 && (
          <div style={S.reviewSection}>
            <h2 style={S.reviewTitle}>Customer Reviews ({product.reviews.length})</h2>
            {product.reviews.map((r, i) => (
              <div key={i} style={S.reviewCard}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={S.reviewName}>{r.reviewerName}</span>
                  <Stars rating={r.rating} />
                </div>
                <p style={S.reviewComment}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage({ cart, onUpdate, onRemove, onBack }) {
  const subtotal = cart.reduce((s, i) => s + discountedPrice(i.price, i.discountPercentage) * i.qty, 0);
  const originalTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalDiscount = originalTotal - subtotal;
  const shipping = subtotal > 50 ? 0 : 4.99;
  const tax = subtotal * 0.18;
  const grandTotal = subtotal + shipping + tax;

  return (
    <div style={S.app}>
      <nav style={S.nav}>
        <span style={S.logo}>Shop<span style={S.logoSpan}>Now</span></span>
      </nav>
      <div style={S.cartContainer}>
        <button style={S.backBtn} onClick={onBack}>
          <BackIcon /> Continue Shopping
        </button>
        <h1 style={S.cartTitle}>Your Cart ({cart.reduce((s, i) => s + i.qty, 0)} items)</h1>

        {cart.length === 0 ? (
          <div style={S.emptyCart}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
            <div style={S.emptyCartTitle}>Your cart is empty</div>
            <div>Add some products to get started!</div>
          </div>
        ) : (
          <div style={S.cartGrid}>
            {/* Items */}
            <div style={S.cartItems}>
              {cart.map(item => {
                const finalPrice = discountedPrice(item.price, item.discountPercentage);
                return (
                  <div key={item.id} style={S.cartItem}>
                    <img src={item.thumbnail} alt={item.title} style={S.cartItemImg} />
                    <div style={S.cartItemInfo}>
                      <div style={S.cartItemCat}>{item.category}</div>
                      <div style={S.cartItemName}>{item.title}</div>
                      <div style={S.cartItemPrice}>Rs{(finalPrice * item.qty).toFixed(2)}</div>
                      <div style={{ fontSize: 11, color: "#9ca3af" }}>${finalPrice.toFixed(2)} each</div>
                      <div style={S.cartItemControls}>
                        <button style={S.qtyBtn} onClick={() => onUpdate(item.id, item.qty - 1)}><MinusIcon /></button>
                        <span style={S.qtyNum}>{item.qty}</span>
                        <button style={S.qtyBtn} onClick={() => onUpdate(item.id, item.qty + 1)}><PlusIcon /></button>
                        <button style={S.removeBtn} onClick={() => onRemove(item.id)}><TrashIcon /></button>
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: "#10b981", fontWeight: 600, whiteSpace: "nowrap" }}>
                      -{item.discountPercentage.toFixed(0)}%
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bill Summary */}
            <div style={S.billCard}>
              <div style={S.billTitle}>Bill Summary</div>
              <div style={S.billRow}>
                <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>${originalTotal.toFixed(2)}</span>
              </div>
              <div style={S.billRow}>
                <span>Discount</span>
                <span style={S.billDiscount}>-Rs{totalDiscount.toFixed(2)}</span>
              </div>
              <div style={S.billRow}>
                <span>Shipping</span>
                <span>{shipping === 0 ? <span style={{ color: "#10b981" }}>FREE</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div style={S.billRow}>
                <span>GST (18%)</span>
                <span>Rs{tax.toFixed(2)}</span>
              </div>
              {shipping > 0 && (
                <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 8 }}>
                  Add Rs{(50 - subtotal).toFixed(2)} more for free shipping
                </div>
              )}
              <div style={S.billRowTotal}>
                <span>Total</span>
                <span>Rs{grandTotal.toFixed(2)}</span>
              </div>
              <button style={S.checkoutBtn}>Proceed to Checkout →</button>
              <div style={{ textAlign: "center", fontSize: 11, color: "#9ca3af", marginTop: 10 }}>
                Secure checkout • Free returns
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("listing"); // listing | product | cart
  const [selectedId, setSelectedId] = useState(null);
  const [cart, setCart] = useState([]);

  const handleAddToCart = useCallback((product, qty) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
  }, []);

  const handleUpdateQty = useCallback((id, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  }, []);

  const handleRemove = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  if (page === "cart") return (
    <CartPage
      cart={cart}
      onUpdate={handleUpdateQty}
      onRemove={handleRemove}
      onBack={() => setPage("listing")}
    />
  );

  if (page === "product") return (
    <ProductPage
      productId={selectedId}
      onBack={() => setPage("listing")}
      cart={cart}
      onAddToCart={handleAddToCart}
      onGoCart={() => setPage("cart")}
    />
  );

  return (
    <ListingPage
      onProduct={(id) => { setSelectedId(id); setPage("product"); }}
      cart={cart}
      onAddToCart={handleAddToCart}
      onGoCart={() => setPage("cart")}
    />
  );
}
