import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronUp,
  CreditCard,
  Heart,
  Home,
  Menu,
  Minus,
  Moon,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Truck,
  User,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { categories, featuredBrands, products } from "./data/products";
import { useStore } from "./context/StoreContext";

const money = (value) => `$${value.toFixed(2)}`;
const salePrice = (product) => product.price * (1 - product.discount / 100);
const fade = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 12 } };
const nav = ["Home", "Shop", "Categories", "About", "Contact"];

function App() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal transition dark:bg-[#151716] dark:text-ivory">
      <Navbar />
      <main className="pt-20">
        <AnimatedRoutes />
      </main>
      <Footer />
      <BackToTop />
      <Toast />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), [location.pathname]);
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<InfoPage title="Frequently Asked Questions" type="faq" />} />
        <Route path="/privacy" element={<InfoPage title="Privacy Policy" />} />
        <Route path="/terms" element={<InfoPage title="Terms & Conditions" />} />
        <Route path="/order-success/:id" element={<SuccessPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function Navbar() {
  const { cartItems, wishlist, dark, setDark } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const suggestions = query ? products.filter((p) => p.title.toLowerCase().includes(query.toLowerCase())).slice(0, 4) : [];
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const submit = (event) => {
    event.preventDefault();
    if (query.trim()) navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-ivory/85 backdrop-blur-2xl dark:border-white/10 dark:bg-[#151716]/85">
      <div className="container-pad flex h-20 items-center gap-3">
        <button className="btn-soft px-3 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
        <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sage text-charcoal shadow-glow">A</span>
          <span className="text-xl">Aurevia</span>
        </Link>
        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {nav.map((item) => <NavLink key={item} to={item === "Home" ? "/" : `/${item.toLowerCase()}`} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? "bg-charcoal text-white dark:bg-ivory dark:text-charcoal" : "hover:bg-white/70 dark:hover:bg-white/10"}`}>{item}</NavLink>)}
        </nav>
        <form onSubmit={submit} className="relative ml-auto hidden w-full max-w-sm md:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/45 dark:text-white/45" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} className="input pl-11" placeholder="Search products" />
          {suggestions.length > 0 && <div className="absolute mt-2 w-full overflow-hidden rounded-3xl bg-white shadow-soft dark:bg-[#202421]">{suggestions.map((p) => <Link key={p.id} to={`/product/${p.slug}`} onClick={() => setQuery("")} className="flex gap-3 p-3 text-sm hover:bg-mist dark:hover:bg-white/10"><img src={p.images[0]} className="h-12 w-12 rounded-2xl object-cover" alt="" /><span className="font-semibold">{p.title}</span></Link>)}</div>}
        </form>
        <IconLink to="/wishlist" count={wishlist.length} icon={<Heart size={20} />} label="Wishlist" />
        <IconLink to="/cart" count={count} icon={<ShoppingBag size={20} />} label="Cart" />
        <button className="btn-soft px-3" onClick={() => setDark(!dark)} aria-label="Toggle dark mode">{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
        <Link className="hidden btn-primary px-4 sm:inline-flex" to="/login"><User size={18} /> Account</Link>
      </div>
      <AnimatePresence>{open && <MobileMenu close={() => setOpen(false)} />}</AnimatePresence>
    </header>
  );
}

function IconLink({ to, icon, count, label }) {
  return <Link to={to} className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-sm transition hover:-translate-y-0.5 dark:bg-white/10" aria-label={label}>{icon}{count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lavender px-1 text-[11px] font-bold text-charcoal">{count}</span>}</Link>;
}

function MobileMenu({ close }) {
  return (
    <motion.div className="fixed inset-0 z-[60] bg-charcoal/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.aside className="h-full w-[86vw] max-w-sm bg-ivory p-5 shadow-soft dark:bg-[#191d1a]" initial={{ x: -360 }} animate={{ x: 0 }} exit={{ x: -360 }} onClick={(e) => e.stopPropagation()}>
        <div className="mb-8 flex items-center justify-between"><Link to="/" onClick={close} className="text-xl font-extrabold">Aurevia</Link><button className="btn-soft px-3" onClick={close}><X size={18} /></button></div>
        <div className="grid gap-2">{[...nav, "Wishlist", "Cart", "Login"].map((item) => <Link key={item} to={item === "Home" ? "/" : `/${item.toLowerCase()}`} onClick={close} className="rounded-2xl px-4 py-3 font-semibold hover:bg-white dark:hover:bg-white/10">{item}</Link>)}</div>
      </motion.aside>
    </motion.div>
  );
}

function Page({ children }) {
  return <motion.div {...fade} transition={{ duration: 0.35 }}>{children}</motion.div>;
}

function HomePage() {
  const featured = products.filter((p) => p.rating >= 4.8).slice(0, 4);
  const trending = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  return (
    <Page>
      <section className="container-pad grid min-h-[calc(100vh-5rem)] items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm dark:bg-white/10"><Sparkles size={16} /> Where Style Meets Simplicity.</span>
          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">Aurevia</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70 dark:text-white/70">A premium everyday marketplace for considered fashion, calm homes, clever tech, and self-care rituals.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link className="btn-primary" to="/shop">Shop Collection <ArrowRight size={18} /></Link><Link className="btn-soft" to="/categories">Explore Categories</Link></div>
          <div className="mt-10 grid grid-cols-3 gap-3 text-sm"><Metric value="24+" label="Curated products" /><Metric value="4.8" label="Average rating" /><Metric value="Free" label="Returns" /></div>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=84" alt="Premium lifestyle products" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
          <div className="glass absolute bottom-5 left-5 right-5 rounded-3xl p-4"><p className="font-bold">Summer edit is live</p><p className="text-sm text-charcoal/65 dark:text-white/65">Soft essentials, fresh devices, polished accessories.</p></div>
        </div>
      </section>
      <LogoStrip />
      <ProductSection title="Featured Products" products={featured} />
      <CountdownBanner />
      <ProductCarousel title="Trending Now" products={trending} />
      <CategoryShowcase />
      <ProductSection title="Best Sellers" products={products.slice(12, 16)} />
      <Testimonials />
      <Newsletter />
      <Highlights />
    </Page>
  );
}

function Metric({ value, label }) {
  return <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-white/10"><p className="text-2xl font-extrabold">{value}</p><p className="text-charcoal/60 dark:text-white/60">{label}</p></div>;
}

function LogoStrip() {
  return <section className="container-pad py-8"><div className="grid gap-3 rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10 sm:grid-cols-5">{featuredBrands.map((brand) => <div key={brand} className="text-center text-sm font-extrabold text-charcoal/55 dark:text-white/55">{brand}</div>)}</div></section>;
}

function ProductSection({ title, products }) {
  return <section className="container-pad py-12"><SectionTitle title={title} action="/shop" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>;
}

function ProductCarousel({ title, products }) {
  return <section className="container-pad py-12"><SectionTitle title={title} action="/shop" /><div className="flex snap-x gap-5 overflow-x-auto pb-4">{products.map((product) => <div key={product.id} className="w-[280px] shrink-0 snap-start"><ProductCard product={product} /></div>)}</div></section>;
}

function SectionTitle({ title, action }) {
  return <div className="mb-6 flex items-end justify-between gap-4"><h2 className="text-3xl font-extrabold">{title}</h2>{action && <Link to={action} className="text-sm font-bold">View all</Link>}</div>;
}

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(product.id);
  return (
    <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-soft dark:bg-white/10">
      <Link to={`/product/${product.slug}`} className="block overflow-hidden bg-mist"><img src={product.images[0]} alt={product.title} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" /></Link>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2"><span className="rounded-full bg-sage/30 px-3 py-1 text-xs font-bold">{product.category}</span><button onClick={() => toggleWishlist(product)} className={`grid h-9 w-9 place-items-center rounded-full ${wished ? "bg-lavender" : "bg-mist dark:bg-white/10"}`}><Heart size={17} fill={wished ? "currentColor" : "none"} /></button></div>
        <Link to={`/product/${product.slug}`} className="line-clamp-2 min-h-12 font-bold">{product.title}</Link>
        <Rating product={product} />
        <div className="mt-3 flex items-center justify-between"><div><span className="text-lg font-extrabold">{money(salePrice(product))}</span>{product.discount > 0 && <span className="ml-2 text-sm text-charcoal/45 line-through dark:text-white/45">{money(product.price)}</span>}</div><button onClick={() => addToCart(product)} className="btn-primary min-h-10 px-3"><Plus size={17} /></button></div>
      </div>
    </motion.article>
  );
}

function Rating({ product }) {
  return <div className="mt-2 flex items-center gap-1 text-sm text-charcoal/60 dark:text-white/60"><Star size={15} fill="#A8CBB7" className="text-sage" /><span className="font-bold text-charcoal dark:text-white">{product.rating}</span><span>({product.reviews})</span></div>;
}

function CountdownBanner() {
  return <section className="container-pad py-8"><div className="grid gap-6 rounded-[2rem] bg-charcoal p-6 text-white shadow-soft md:grid-cols-[1fr_auto] md:items-center lg:p-8"><div><p className="font-bold text-sage">Limited weekend offer</p><h2 className="mt-2 text-3xl font-extrabold">Extra 15% off calm-home essentials</h2></div><Link className="btn-primary bg-white text-charcoal" to="/shop?category=Home%20%26%20Living">Shop the edit</Link></div></section>;
}

function CategoryShowcase() {
  return <section className="container-pad py-12"><SectionTitle title="Top Categories" action="/categories" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map((cat) => <Link to={`/shop?category=${encodeURIComponent(cat.name)}`} key={cat.name} className="group relative overflow-hidden rounded-3xl shadow-sm"><img src={cat.image} alt={cat.name} className="h-60 w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" /><span className="absolute bottom-5 left-5 text-2xl font-extrabold text-white">{cat.name}</span></Link>)}</div></section>;
}

function Testimonials() {
  const quotes = ["Everything feels curated, not crowded.", "The cart and checkout are refreshingly simple.", "Aurevia has the calmest shopping experience I have used."];
  return <section className="container-pad py-12"><SectionTitle title="Customer Love" /><div className="grid gap-5 md:grid-cols-3">{quotes.map((q, i) => <div key={q} className="rounded-3xl bg-white p-6 shadow-sm dark:bg-white/10"><div className="flex text-sage">{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={16} fill="currentColor" />)}</div><p className="mt-5 text-lg font-bold">"{q}"</p><p className="mt-5 text-sm text-charcoal/60 dark:text-white/60">Verified customer {i + 1}</p></div>)}</div></section>;
}

function Newsletter() {
  const { notify } = useStore();
  return <section className="container-pad py-12"><div className="rounded-[2rem] bg-gradient-to-br from-sage via-skysoft to-lavender p-6 shadow-soft md:p-10"><div className="max-w-2xl"><h2 className="text-3xl font-extrabold">Join the Aurevia letter</h2><p className="mt-3 text-charcoal/70">New drops, thoughtful guides, and private offers in one tidy note.</p><form onSubmit={(e) => { e.preventDefault(); notify("You are subscribed"); }} className="mt-6 flex flex-col gap-3 sm:flex-row"><input className="input" type="email" required placeholder="you@example.com" /><button className="btn-primary">Subscribe</button></form></div></div></section>;
}

function Highlights() {
  const items = [[Truck, "Fast delivery"], [ShieldCheck, "Secure checkout"], [BadgeCheck, "Quality checked"], [Zap, "Easy returns"]];
  return <section className="container-pad py-12"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(([Icon, label]) => <div key={label} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage/40"><Icon size={22} /></span><span className="font-bold">{label}</span></div>)}</div></section>;
}

function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sort, setSort] = useState("popular");
  const [max, setMax] = useState(350);
  const [rating, setRating] = useState(0);
  const [mobileFilters, setMobileFilters] = useState(false);
  useEffect(() => { const next = {}; if (query) next.search = query; if (category !== "All") next.category = category; setParams(next, { replace: true }); }, [query, category]);
  const filtered = useMemo(() => {
    let list = products.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()) && (category === "All" || p.category === category) && salePrice(p) <= max && p.rating >= rating);
    if (sort === "newest") list.sort((a, b) => b.createdAt - a.createdAt);
    if (sort === "low") list.sort((a, b) => salePrice(a) - salePrice(b));
    if (sort === "high") list.sort((a, b) => salePrice(b) - salePrice(a));
    if (sort === "popular") list.sort((a, b) => b.popularity - a.popularity);
    return list;
  }, [query, category, sort, max, rating]);
  const filters = <Filters category={category} setCategory={setCategory} max={max} setMax={setMax} rating={rating} setRating={setRating} />;
  return (
    <Page>
      <HeroBand eyebrow="Shop Aurevia" title="Find your next everyday favorite." />
      <section className="container-pad grid gap-8 py-10 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">{filters}</aside>
        <div>
          <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <input className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the catalog" />
            <select className="input md:w-52" value={sort} onChange={(e) => setSort(e.target.value)}><option value="popular">Popularity</option><option value="newest">Newest</option><option value="low">Price Low to High</option><option value="high">Price High to Low</option></select>
            <button className="btn-soft lg:hidden" onClick={() => setMobileFilters(true)}><SlidersHorizontal size={18} /> Filters</button>
          </div>
          <div className="mb-5 text-sm font-semibold text-charcoal/60 dark:text-white/60">{filtered.length} products found</div>
          {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <Empty title="No products match your filters" action="Reset filters" onClick={() => { setQuery(""); setCategory("All"); setMax(350); setRating(0); }} />}
        </div>
      </section>
      <AnimatePresence>{mobileFilters && <Drawer title="Filters" close={() => setMobileFilters(false)}>{filters}</Drawer>}</AnimatePresence>
    </Page>
  );
}

function Filters({ category, setCategory, max, setMax, rating, setRating }) {
  return <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><h3 className="mb-5 font-extrabold">Filters</h3><label className="text-sm font-bold">Category</label><div className="mt-3 grid gap-2">{["All", ...categories.map((c) => c.name)].map((name) => <button key={name} onClick={() => setCategory(name)} className={`rounded-2xl px-4 py-3 text-left text-sm font-semibold ${category === name ? "bg-charcoal text-white dark:bg-ivory dark:text-charcoal" : "bg-mist dark:bg-white/10"}`}>{name}</button>)}</div><label className="mt-6 block text-sm font-bold">Max price: {money(max)}</label><input className="mt-3 w-full accent-sage" type="range" min="30" max="350" value={max} onChange={(e) => setMax(Number(e.target.value))} /><label className="mt-6 block text-sm font-bold">Minimum rating</label><select className="input mt-3" value={rating} onChange={(e) => setRating(Number(e.target.value))}><option value="0">Any rating</option><option value="4.5">4.5+</option><option value="4.7">4.7+</option><option value="4.8">4.8+</option></select></div>;
}

function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { addToCart, toggleWishlist, wishlist, viewProduct, recentlyViewed } = useStore();
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);
  useEffect(() => { if (product) viewProduct(product.id); }, [slug]);
  if (!product) return <NotFoundPage />;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  return (
    <Page>
      <section className="container-pad py-10">
        <Breadcrumb items={["Home", "Shop", product.title]} />
        <div className="grid gap-10 lg:grid-cols-2">
          <div><img src={product.images[image]} alt={product.title} className="aspect-square w-full rounded-[2rem] object-cover shadow-soft" /><div className="mt-4 grid grid-cols-3 gap-3">{product.images.map((src, i) => <button key={i} onClick={() => setImage(i)} className={`overflow-hidden rounded-2xl border-2 ${image === i ? "border-sage" : "border-transparent"}`}><img src={src} alt="" className="aspect-square w-full object-cover" /></button>)}</div></div>
          <div>
            <span className="rounded-full bg-sage/30 px-3 py-1 text-sm font-bold">{product.category}</span>
            <h1 className="mt-4 text-4xl font-extrabold">{product.title}</h1>
            <Rating product={product} />
            <p className="mt-5 text-lg leading-8 text-charcoal/70 dark:text-white/70">{product.description}</p>
            <div className="mt-6 flex items-end gap-3"><span className="text-4xl font-extrabold">{money(salePrice(product))}</span>{product.discount > 0 && <span className="pb-1 text-lg text-charcoal/45 line-through dark:text-white/45">{money(product.price)}</span>}</div>
            <div className="mt-6 flex flex-wrap items-center gap-3"><Stepper value={qty} setValue={setQty} /><button className="btn-primary" onClick={() => addToCart(product, qty)}><ShoppingBag size={18} /> Add to cart</button><button className="btn-soft" onClick={() => toggleWishlist(product)}><Heart size={18} fill={wishlist.includes(product.id) ? "currentColor" : "none"} /> Wishlist</button></div>
            <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><h2 className="font-extrabold">Specifications</h2><ul className="mt-3 grid gap-2">{product.specifications.map((item) => <li key={item} className="flex gap-2 text-sm text-charcoal/70 dark:text-white/70"><Check size={17} className="text-sage" /> {item}</li>)}</ul></div>
            <Reviews />
          </div>
        </div>
      </section>
      <ProductSection title="Related Products" products={related} />
      {recentlyViewed.length > 1 && <ProductSection title="Recently Viewed" products={recentlyViewed.filter((p) => p.id !== product.id).slice(0, 4)} />}
    </Page>
  );
}

function Stepper({ value, setValue }) {
  return <div className="flex h-12 items-center rounded-full bg-white shadow-sm dark:bg-white/10"><button className="grid h-12 w-12 place-items-center" onClick={() => setValue(Math.max(1, value - 1))}><Minus size={16} /></button><span className="w-8 text-center font-bold">{value}</span><button className="grid h-12 w-12 place-items-center" onClick={() => setValue(value + 1)}><Plus size={16} /></button></div>;
}

function Reviews() {
  return <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><h2 className="font-extrabold">Customer Reviews</h2><p className="mt-2 text-sm text-charcoal/65 dark:text-white/65">Beautiful quality, fast delivery, and packaging that feels genuinely premium.</p></div>;
}

function CategoriesPage() {
  return <Page><HeroBand eyebrow="Categories" title="Shop by the way you live." /><CategoryShowcase /></Page>;
}

function WishlistPage() {
  const { wishlistItems, moveToCart, toggleWishlist } = useStore();
  return <Page><HeroBand eyebrow="Wishlist" title="Your saved pieces." /><section className="container-pad py-10">{wishlistItems.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{wishlistItems.map((p) => <div key={p.id}><ProductCard product={p} /><div className="mt-3 grid grid-cols-2 gap-2"><button className="btn-primary" onClick={() => moveToCart(p)}>Move</button><button className="btn-soft" onClick={() => toggleWishlist(p)}>Remove</button></div></div>)}</div> : <Empty title="Your wishlist is empty" action="Browse products" to="/shop" />}</section></Page>;
}

function CartPage() {
  const { cartItems, totals, removeFromCart, updateQuantity, clearCart } = useStore();
  return <Page><HeroBand eyebrow="Cart" title="Review your bag." /><section className="container-pad grid gap-8 py-10 lg:grid-cols-[1fr_360px]">{cartItems.length ? <><div className="grid gap-4">{cartItems.map((item) => <div key={item.id} className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm dark:bg-white/10 sm:flex-row sm:items-center"><img src={item.images[0]} alt={item.title} className="h-28 w-28 rounded-2xl object-cover" /><div className="flex-1"><h3 className="font-extrabold">{item.title}</h3><p className="text-sm text-charcoal/60 dark:text-white/60">{item.category}</p><p className="mt-2 font-bold">{money(salePrice(item))}</p></div><Stepper value={item.quantity} setValue={(qty) => updateQuantity(item.id, qty)} /><button className="btn-soft px-3" onClick={() => removeFromCart(item.id)}><Trash2 size={18} /></button></div>)}<button className="btn-soft w-fit" onClick={clearCart}>Clear cart</button></div><OrderSummary totals={totals} checkout /></> : <div className="lg:col-span-2"><Empty title="Your cart is empty" action="Start shopping" to="/shop" /></div>}</section></Page>;
}

function OrderSummary({ totals, checkout }) {
  return <aside className="h-fit rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><h2 className="text-xl font-extrabold">Order Summary</h2><SummaryLine label="Subtotal" value={totals.subtotal} /><SummaryLine label="Savings" value={-totals.savings} /><SummaryLine label="Shipping" value={totals.shipping} /><div className="my-4 border-t border-charcoal/10 dark:border-white/10" /><SummaryLine label="Total" value={totals.total} strong />{checkout && <Link className="btn-primary mt-5 w-full" to="/checkout">Checkout</Link>}<div className="mt-4 rounded-2xl bg-mist p-3 text-sm dark:bg-white/10"><span className="font-bold">Coupon:</span> AUREVIA15 UI ready for campaigns.</div></aside>;
}

function SummaryLine({ label, value, strong }) {
  return <div className={`mt-4 flex justify-between ${strong ? "text-lg font-extrabold" : "text-sm"}`}><span>{label}</span><span>{money(value)}</span></div>;
}

function CheckoutPage() {
  const { cartItems, totals, placeOrder } = useStore();
  const [method, setMethod] = useState("cod");
  const [modal, setModal] = useState("");
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    if (!cartItems.length) return navigate("/cart");
    if (method === "card") return setModal("Payment service is currently unavailable. Please try again later or choose Cash on Delivery.");
    if (method === "upi") return setModal("UPI server is temporarily down. Please use Cash on Delivery.");
    const order = placeOrder({ method: "Cash on Delivery" });
    navigate(`/order-success/${order.id}`);
  };
  return <Page><HeroBand eyebrow="Checkout" title="A simple, secure finish." /><section className="container-pad grid gap-8 py-10 lg:grid-cols-[1fr_360px]"><form onSubmit={submit} className="grid gap-5"><Panel title="Shipping Details"><div className="grid gap-3 sm:grid-cols-2"><input className="input" required placeholder="Full name" /><input className="input" required type="email" placeholder="Email" /><input className="input" required placeholder="Phone" /><input className="input" required placeholder="City" /><input className="input sm:col-span-2" required placeholder="Address" /></div></Panel><Panel title="Payment Method"><div className="grid gap-3">{[["cod", "Cash on Delivery", "Fully working"], ["card", "Credit/Debit Card", "Frontend preview"], ["upi", "UPI Payment", "Frontend preview"]].map(([id, label, help]) => <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 ${method === id ? "border-sage bg-sage/20" : "border-charcoal/10 dark:border-white/10"}`}><input type="radio" checked={method === id} onChange={() => setMethod(id)} /><CreditCard size={18} /><span><span className="block font-bold">{label}</span><span className="text-sm text-charcoal/60 dark:text-white/60">{help}</span></span></label>)}</div></Panel><button className="btn-primary w-full sm:w-fit">{method === "cod" ? "Place order" : "Pay now"}</button></form><OrderSummary totals={totals} />{modal && <Modal title="Payment unavailable" close={() => setModal("")}>{modal}</Modal>}</section></Page>;
}

function Panel({ title, children }) {
  return <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><h2 className="mb-4 text-xl font-extrabold">{title}</h2>{children}</div>;
}

function AuthPage({ mode }) {
  const register = mode === "register";
  return <Page><section className="container-pad grid min-h-[calc(100vh-10rem)] place-items-center py-10"><div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-soft dark:bg-white/10"><h1 className="text-3xl font-extrabold">{register ? "Create account" : "Welcome back"}</h1><p className="mt-2 text-charcoal/60 dark:text-white/60">Access your Aurevia dashboard, profile, and order history.</p><form className="mt-6 grid gap-3">{register && <input className="input" placeholder="Full name" />}<input className="input" type="email" placeholder="Email" /><input className="input" type="password" placeholder="Password" /><Link className="btn-primary mt-2" to="/dashboard">{register ? "Register" : "Login"}</Link></form><p className="mt-5 text-sm">{register ? "Already have an account?" : "New to Aurevia?"} <Link className="font-bold" to={register ? "/login" : "/register"}>{register ? "Login" : "Register"}</Link></p></div></section></Page>;
}

function DashboardPage() {
  const { orders, wishlistItems, cartItems } = useStore();
  return <Page><HeroBand eyebrow="Dashboard" title="Your Aurevia space." /><section className="container-pad grid gap-5 py-10 md:grid-cols-3"><Metric value={orders.length} label="Orders" /><Metric value={wishlistItems.length} label="Wishlist items" /><Metric value={cartItems.length} label="Cart lines" /></section></Page>;
}

function ProfilePage() {
  return <Page><HeroBand eyebrow="Profile" title="Your details." /><section className="container-pad py-10"><Panel title="Profile Information"><div className="grid gap-3 sm:grid-cols-2"><input className="input" defaultValue="Aurevia Customer" /><input className="input" defaultValue="customer@aurevia.test" /><input className="input sm:col-span-2" defaultValue="Minimal Street, Design District" /></div><button className="btn-primary mt-4">Save profile</button></Panel></section></Page>;
}

function OrdersPage() {
  const { orders } = useStore();
  return <Page><HeroBand eyebrow="Orders" title="Order history." /><section className="container-pad py-10">{orders.length ? <div className="grid gap-4">{orders.map((o) => <div key={o.id} className="rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><div className="flex flex-wrap justify-between gap-3"><h2 className="font-extrabold">{o.id}</h2><span>{money(o.total)}</span></div><p className="mt-2 text-sm text-charcoal/60 dark:text-white/60">{new Date(o.date).toLocaleString()} - {o.details.method}</p></div>)}</div> : <Empty title="No orders yet" action="Go shopping" to="/shop" />}</section></Page>;
}

function AboutPage() {
  return <Page><HeroBand eyebrow="About Aurevia" title="Designed for thoughtful shopping." /><section className="container-pad grid gap-8 py-10 md:grid-cols-2"><p className="text-lg leading-8 text-charcoal/70 dark:text-white/70">Aurevia brings together refined essentials across fashion, home, technology, wellness, books, and accessories. The experience is intentionally calm, fast, and easy to trust.</p><img className="rounded-[2rem] shadow-soft" src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80" alt="Aurevia team" /></section><Highlights /></Page>;
}

function ContactPage() {
  return <Page><HeroBand eyebrow="Contact" title="We are here to help." /><section className="container-pad grid gap-8 py-10 lg:grid-cols-2"><Panel title="Send a message"><form className="grid gap-3"><input className="input" placeholder="Name" /><input className="input" type="email" placeholder="Email" /><textarea className="input min-h-36" placeholder="How can we help?" /><button className="btn-primary w-fit">Send message</button></form></Panel><Panel title="Support"><p className="leading-8 text-charcoal/70 dark:text-white/70">Email support@aurevia.test for orders, returns, partnerships, and product questions. Average response time is under one business day.</p></Panel></section></Page>;
}

function InfoPage({ title, type }) {
  const faq = ["How does checkout work?", "Can I save products?", "Is payment integrated?", "Where is data stored?"];
  return <Page><HeroBand eyebrow="Aurevia" title={title} /><section className="container-pad py-10">{type === "faq" ? <div className="grid gap-4">{faq.map((q) => <details key={q} className="rounded-3xl bg-white p-5 shadow-sm dark:bg-white/10"><summary className="cursor-pointer font-extrabold">{q}</summary><p className="mt-3 text-charcoal/65 dark:text-white/65">Aurevia is frontend-only. Cart, wishlist, dark mode, and orders are stored locally in your browser.</p></details>)}</div> : <Panel title={title}><p className="leading-8 text-charcoal/70 dark:text-white/70">This demo storefront uses local browser storage only. No backend, database, or payment gateway is connected. Cash on Delivery is the only completed checkout path.</p></Panel>}</section></Page>;
}

function SuccessPage() {
  const { id } = useParams();
  return <Page><section className="container-pad grid min-h-[calc(100vh-10rem)] place-items-center py-10"><div className="max-w-xl rounded-[2rem] bg-white p-8 text-center shadow-soft dark:bg-white/10"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage"><Check size={30} /></div><h1 className="mt-6 text-4xl font-extrabold">Order placed</h1><p className="mt-3 text-charcoal/65 dark:text-white/65">Your order {id} was placed successfully with Cash on Delivery.</p><Link className="btn-primary mt-6" to="/orders">View order history</Link></div></section></Page>;
}

function NotFoundPage() {
  return <Page><section className="container-pad grid min-h-[calc(100vh-10rem)] place-items-center py-10 text-center"><div><h1 className="text-6xl font-extrabold">404</h1><p className="mt-3 text-charcoal/65 dark:text-white/65">This page slipped out of the collection.</p><Link className="btn-primary mt-6" to="/">Go home</Link></div></section></Page>;
}

function HeroBand({ eyebrow, title }) {
  return <section className="container-pad py-10"><div className="rounded-[2rem] bg-gradient-to-br from-white via-sage/25 to-skysoft/35 p-6 shadow-sm dark:from-white/10 dark:via-sage/10 dark:to-lavender/10 md:p-9"><p className="font-bold text-charcoal/60 dark:text-white/60">{eyebrow}</p><h1 className="mt-2 max-w-4xl text-4xl font-extrabold md:text-5xl">{title}</h1></div></section>;
}

function Breadcrumb({ items }) {
  return <div className="mb-6 flex flex-wrap gap-2 text-sm text-charcoal/55 dark:text-white/55">{items.map((item, i) => <span key={item}>{item}{i < items.length - 1 && <span className="mx-2">/</span>}</span>)}</div>;
}

function Empty({ title, action, to, onClick }) {
  const body = <><Package size={42} className="mx-auto text-sage" /><h2 className="mt-4 text-2xl font-extrabold">{title}</h2>{to ? <Link className="btn-primary mt-5" to={to}>{action}</Link> : <button className="btn-primary mt-5" onClick={onClick}>{action}</button>}</>;
  return <div className="rounded-[2rem] bg-white p-10 text-center shadow-sm dark:bg-white/10">{body}</div>;
}

function Drawer({ title, close, children }) {
  return <motion.div className="fixed inset-0 z-[70] bg-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}><motion.aside className="ml-auto h-full w-[88vw] max-w-sm overflow-y-auto bg-ivory p-5 dark:bg-[#191d1a]" initial={{ x: 380 }} animate={{ x: 0 }} exit={{ x: 380 }} onClick={(e) => e.stopPropagation()}><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-extrabold">{title}</h2><button className="btn-soft px-3" onClick={close}><X size={18} /></button></div>{children}</motion.aside></motion.div>;
}

function Modal({ title, close, children }) {
  return <div className="fixed inset-0 z-[80] grid place-items-center bg-charcoal/50 p-4"><div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-soft dark:bg-[#202421]"><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold">{title}</h2><button className="btn-soft px-3" onClick={close}><X size={18} /></button></div><p className="mt-4 leading-7 text-charcoal/70 dark:text-white/70">{children}</p><button className="btn-primary mt-5 w-full" onClick={close}>Choose Cash on Delivery</button></div></div>;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const onScroll = () => setShow(scrollY > 500); addEventListener("scroll", onScroll); return () => removeEventListener("scroll", onScroll); }, []);
  return show ? <button className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-charcoal text-white shadow-soft dark:bg-ivory dark:text-charcoal" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><ChevronUp size={20} /></button> : null;
}

function Toast() {
  const { toast } = useStore();
  return <AnimatePresence>{toast && <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white shadow-soft">{toast}</motion.div>}</AnimatePresence>;
}

function Footer() {
  return <footer className="mt-12 border-t border-charcoal/10 bg-white/60 py-10 dark:border-white/10 dark:bg-white/5"><div className="container-pad grid gap-8 md:grid-cols-4"><div><h2 className="text-2xl font-extrabold">Aurevia</h2><p className="mt-3 text-sm text-charcoal/60 dark:text-white/60">Where Style Meets Simplicity.</p></div>{[["Shop", "Shop", "Categories", "Wishlist"], ["Account", "Dashboard", "Profile", "Orders"], ["Company", "About", "Contact", "FAQ"], ["Legal", "Privacy", "Terms"]].map(([head, ...links]) => <div key={head}><h3 className="font-extrabold">{head}</h3><div className="mt-3 grid gap-2">{links.map((link) => <Link key={link} className="text-sm text-charcoal/60 hover:text-charcoal dark:text-white/60 dark:hover:text-white" to={`/${link.toLowerCase().replaceAll(" ", "-")}`}>{link}</Link>)}</div></div>)}</div></footer>;
}

export default App;
