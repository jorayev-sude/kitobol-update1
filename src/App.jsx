import { useState, useEffect } from "react";
import { Icon } from "./Icons.jsx";

const CATS = { roman: "Roman", bolalar: "Bolalar", tarix: "Tarixiy" };
const price = (n) => Number(n).toLocaleString("uz-UZ") + " so‘m";

const COVER_THEMES = {
  crimson: { bg: "linear-gradient(145deg, #4a1220 0%, #7c1f35 55%, #2b0912 100%)", accent: "#f6c98e", badge: "Roman" },
  emerald: { bg: "linear-gradient(145deg, #0d3b2e 0%, #17614c 55%, #07221a 100%)", accent: "#d7e7c5", badge: "Tarixiy" },
  cobalt:  { bg: "linear-gradient(145deg, #162f59 0%, #245094 55%, #0d1c36 100%)", accent: "#ffd27f", badge: "Bolalar" },
  amber:   { bg: "linear-gradient(145deg, #5c3008 0%, #9b5214 55%, #301703 100%)", accent: "#ffe4b5", badge: "Bolalar" },
  plum:    { bg: "linear-gradient(145deg, #321947 0%, #5c2d82 55%, #1b0d26 100%)", accent: "#f3d1f4", badge: "Roman" },
  slate:   { bg: "linear-gradient(145deg, #1c2833 0%, #34495e 55%, #0f161c 100%)", accent: "#aed6f1", badge: "Tarixiy" },
};

const SEED_BOOKS = [
  {
    id: 1, title: "O‘tkan kunlar", author: "Abdulla Qodiriy", price: 45000,
    theme: "crimson", image: "", category: "roman",
    text: "O‘tkan kunlar — Abdulla Qodiriyning mashhur tarixiy romani.\n\nAsarda Otabek va Kumushning hayoti, muhabbati va o‘sha davr jamiyatidagi voqealar tasvirlanadi."
  },
  {
    id: 2, title: "Mehrobdan chayon", author: "Abdulla Qodiriy", price: 50000,
    theme: "emerald", image: "", category: "tarix",
    text: "Mehrobdan chayon — Abdulla Qodiriy qalamiga mansub tarixiy roman.\n\nAsarda Anvar va Ra'noning hayoti, muhabbat va adolatsizlik haqida hikoya qilinadi."
  },
  {
    id: 3, title: "Sariq devni minib", author: "Xudoyberdi To‘xtaboyev", price: 38000,
    theme: "cobalt", image: "", category: "bolalar",
    text: "Sariq devni minib — Xudoyberdi To‘xtaboyevning mashhur asari.\n\nBosh qahramoni Hoshimjon juda qiziquvchan va sho‘x bola."
  },
  {
    id: 4, title: "Shum bola", author: "G‘afur G‘ulom", price: 42000,
    theme: "amber", image: "", category: "bolalar",
    text: "Shum bola — G‘afur G‘ulomning mashhur qissasi.\n\nAsarda sho‘x, topqir va qiziquvchan bolaning hayoti tasvirlangan."
  },
  {
    id: 5, title: "Dunyoning ishlari", author: "O‘tkir Hoshimov", price: 55000,
    theme: "plum", image: "", category: "roman",
    text: "Dunyoning ishlari — O‘tkir Hoshimovning mashhur asari.\n\nOna mehri, insoniylik va oilaviy qadriyatlar haqida hikoya qiladi."
  },
  {
    id: 6, title: "Ikki eshik orasi", author: "O‘tkir Hoshimov", price: 60000,
    theme: "slate", image: "", category: "tarix",
    text: "Ikki eshik orasi — O‘tkir Hoshimovning mashhur romani.\n\nUrush yillari, inson taqdiri, do‘stlik va hayot sinovlari tasvirlanadi."
  },
];

const SEED_USERS = [
  { id: 1, name: "Admin", email: "admin@kitobol.uz", password: "KitobAdmin2026!", role: "admin", cart: [], favs: [] },
];

function useLS(key, init) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? init; } catch { return init; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);
  return [v, setV];
}

function BookCoverArt({ book, size = "md" }) {
  const [imgErr, setImgErr] = useState(false);
  const t = COVER_THEMES[book.theme] || COVER_THEMES.emerald;
  const hasImg = Boolean(book.image) && !imgErr;

  if (size === "sm") {
    return (
      <div className="cover-thumb" style={{ background: t.bg }}>
        {hasImg ? (
          <img src={book.image} alt={book.title} onError={() => setImgErr(true)} />
        ) : (
          <span style={{ color: t.accent }}><Icon name="book" size={16} /></span>
        )}
      </div>
    );
  }

  return (
    <div className={"book-cover " + (size === "lg" ? "cover-lg" : "")} style={{ background: t.bg }}>
      {hasImg ? (
        <img src={book.image} alt={book.title} loading="lazy" onError={() => setImgErr(true)} className="cover-img" />
      ) : (
        <>
          <div className="cover-spine" />
          <div className="cover-ornament" style={{ borderColor: t.accent + "55" }} />
          <div className="cover-inner">
            <span className="cover-tag" style={{ color: t.accent }}>{CATS[book.category] || t.badge}</span>
            <strong className="cover-title">{book.title}</strong>
            <span className="cover-author">{book.author}</span>
          </div>
          <div className="cover-footer" style={{ color: t.accent }}>
            <span>KITOB_OL</span>
            <Icon name="book-open" size={14} />
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [books, setBooks] = useLS("kb_books_v3", SEED_BOOKS);
  const [users, setUsers] = useLS("kb_users_v2", SEED_USERS);
  const [session, setSession] = useLS("kb_session", null);
  const [theme, setTheme] = useLS("kb_theme", "light");
  const [orders, setOrders] = useLS("kb_orders", []);
  const [page, setPage] = useState(location.hash.slice(1) || "home");

  useEffect(() => {
    const h = () => setPage(location.hash.slice(1) || "home");
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  useEffect(() => { document.body.classList.toggle("dark", theme === "dark"); }, [theme]);

  const go = (p) => { location.hash = p; window.scrollTo(0, 0); };
  const user = users.find((u) => u.id === session);
  const patchUser = (fn) => setUsers((us) => us.map((u) => (u.id === session ? fn(u) : u)));

  const needLogin = () => { alert("Avval tizimga kiring!"); go("login"); };
  const addToCart = (id) => {
    if (!user) return needLogin();
    patchUser((u) => ({ ...u, cart: [...u.cart, id] }));
  };
  const toggleFav = (id) => {
    if (!user) return needLogin();
    patchUser((u) => ({ ...u, favs: u.favs.includes(id) ? u.favs.filter((f) => f !== id) : [...u.favs, id] }));
  };

  const cartBooks = user ? user.cart.map((id) => books.find((b) => b.id === id)).filter(Boolean) : [];
  const cardProps = { favs: user?.favs || [], addToCart, toggleFav };

  const placeOrder = () => {
    const items = cartBooks.map(({ id, title, author, theme, image, category, price }) => ({ id, title, author, theme, image, category, price }));
    setOrders([{ id: Date.now(), userId: session, items, total: items.reduce((s, b) => s + Number(b.price), 0),
      date: new Date().toLocaleString("uz-UZ"), status: 0, report: null }, ...orders]);
    patchUser((u) => ({ ...u, cart: [] }));
    alert("Buyurtmangiz qabul qilindi! Rahmat.");
    go("account");
  };
  const signup = ({ name, email, password }) => {
    if (users.some((u) => u.email === email.toLowerCase())) return "Bu email allaqachon ro‘yxatdan o‘tgan.";
    const u = { id: Date.now(), name, email: email.toLowerCase(), password, role: "user", cart: [], favs: [] };
    setUsers([...users, u]); setSession(u.id); go("home");
  };
  const login = ({ email, password }) => {
    const u = users.find((x) => x.email === email.toLowerCase() && x.password === password);
    if (!u) return "Email yoki parol noto‘g‘ri.";
    setSession(u.id); go(u.role === "admin" ? "admin" : "home");
  };
  const logout = () => { setSession(null); go("home"); };

  const nav = [["home", "Bosh sahifa"], ["books", "Kitoblar"], ["favorites", "Sevimlilar"], ["reader", "Online o‘qish"]];
  if (user) nav.push(["account", "Kabinet"]);
  if (user?.role === "admin") nav.push(["admin", "Admin panel"]);

  return (
    <>
      <header className="header">
        <a href="#home" className="logo">
          <span className="logo-mark"><Icon name="book-open" size={18} /></span>
          Kitob<span>_Ol</span>
        </a>
        <nav>
          {nav.map(([k, t]) => <a key={k} href={"#" + k} className={page === k ? "active" : ""}>{t}</a>)}
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="user-chip"><Icon name="user" size={15} /> {user.name}</span>
              <a href="#cart" className="cart-btn"><Icon name="cart" size={15} /> Savat <span>{cartBooks.length}</span></a>
              <button className="ghost-btn" onClick={logout}>Chiqish</button>
            </>
          ) : (
            <>
              <a href="#login" className="ghost-btn">Kirish</a>
              <a href="#signup" className="order-btn">Ro‘yxatdan o‘tish</a>
            </>
          )}
          <button className="theme-btn" aria-label="Mavzu" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
        </div>
      </header>

      <div className="page" key={page}>
      {page === "home" && <Home books={books} cardProps={cardProps} />}
      {page === "books" && <Books books={books} cardProps={cardProps} />}
      {page === "favorites" && <Favorites books={books} cardProps={cardProps} user={user} />}
      {page === "reader" && <Reader books={books} />}
      {page === "cart" && (
        <Cart user={user} items={cartBooks}
          remove={(i) => patchUser((u) => ({ ...u, cart: u.cart.filter((_, x) => x !== i) }))}
          order={placeOrder} />
      )}
      {page === "login" && <Auth mode="login" onSubmit={login} />}
      {page === "signup" && <Auth mode="signup" onSubmit={signup} />}
      {page === "account" && <Account user={user} orders={orders} setOrders={setOrders} />}
      {page === "admin" && <Admin user={user} books={books} setBooks={setBooks} orders={orders} users={users} setOrders={setOrders} />}
      </div>

      <footer>
        <a href="#home" className="logo">
          <span className="logo-mark"><Icon name="book-open" size={16} /></span>
          Kitob<span>_Ol</span>
        </a>
        <p>© 2026 Kitob_Ol</p>
      </footer>
    </>
  );
}

function BookCard({ book, favs, addToCart, toggleFav }) {
  const liked = favs.includes(book.id);
  return (
    <div className="book-card">
      <BookCoverArt book={book} />
      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>
      <div className="book-price">{price(book.price)}</div>
      <div className="book-actions">
        <button className="btn-with-icon" onClick={() => addToCart(book.id)}>
          <Icon name="cart" size={14} /> Savatga
        </button>
        <button className={"like-btn " + (liked ? "liked" : "")} aria-label="Sevimlilarga" onClick={() => toggleFav(book.id)}>
          <Icon name={liked ? "heart-filled" : "heart"} size={17} />
        </button>
      </div>
    </div>
  );
}

function Home({ books, cardProps }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="badge"><Icon name="sparkles" size={14} /> Online kitob do‘koni</span>
          <h1>Bilim sari <span>birinchi qadam</span></h1>
          <p>Sevimli kitoblaringizni toping, xarid qiling va istalgan vaqtda online o‘qing.</p>
          <a href="#books" className="main-btn">Kitoblarni ko‘rish <Icon name="arrow-right" size={16} /></a>
        </div>
        <div className="hero-showcase" aria-hidden="true">
          {books.slice(0, 3).map((b, i) => (
            <div className={"hero-book hb-" + i} key={b.id}>
              <BookCoverArt book={b} />
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div><span className="small-title">Bizning tanlovimiz</span><h2>Mashhur kitoblar</h2></div>
          <a href="#books" className="more-link">Barchasini ko‘rish <Icon name="arrow-right" size={15} /></a>
        </div>
        <div className="books-grid">
          {books.slice(0, 3).map((b) => <BookCard key={b.id} book={b} {...cardProps} />)}
        </div>
      </section>
      <section className="promo">
        <div>
          <span className="small-title">Yangi imkoniyat</span>
          <h2>Online kitob o‘qishni boshlang!</h2>
          <p>O‘zingizga yoqqan kitobni tanlang va o‘qishni boshlang.</p>
          <a href="#reader" className="main-btn">Online o‘qish <Icon name="arrow-right" size={16} /></a>
        </div>
        <div className="promo-icon"><Icon name="book-open" size={64} /></div>
      </section>
    </main>
  );
}

function Books({ books, cardProps }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState("all");
  const list = books.filter((b) =>
    (b.title + " " + b.author).toLowerCase().includes(q.toLowerCase()) && (f === "all" || b.category === f));
  return (
    <main className="section page-content">
      <div className="section-heading"><div><span className="small-title">Kitoblar katalogi</span><h1>Barcha kitoblar</h1></div></div>
      <div className="search-wrap">
        <Icon name="search" size={18} className="search-icon" />
        <input type="search" className="search-input" placeholder="Kitob yoki muallif nomini qidiring..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="filter-buttons">
        {[["all", "Barchasi"], ...Object.entries(CATS)].map(([k, t]) => (
          <button key={k} className={"filter-btn " + (f === k ? "active" : "")} onClick={() => setF(k)}>{t}</button>
        ))}
      </div>
      <div className="books-grid">
        {list.length ? list.map((b) => <BookCard key={b.id} book={b} {...cardProps} />) : (
          <div className="empty-message">
            <div className="empty-icon"><Icon name="search" size={30} /></div>
            <p>Kitob topilmadi</p>
          </div>
        )}
      </div>
    </main>
  );
}

function Favorites({ books, cardProps, user }) {
  const list = books.filter((b) => cardProps.favs.includes(b.id));
  return (
    <main className="section page-content">
      <div className="section-heading"><div><span className="small-title">Siz yoqtirgan kitoblar</span><h1 className="title-with-icon"><Icon name="heart-filled" size={26} className="accent-rose" /> Sevimlilarim</h1></div></div>
      <div className="books-grid">
        {list.length ? list.map((b) => <BookCard key={b.id} book={b} {...cardProps} />) : (
          <div className="empty-message">
            <div className="empty-icon rose"><Icon name="heart" size={30} /></div>
            <p>{user ? "Hozircha sevimli kitoblaringiz yo‘q." : "Sevimlilarni ko‘rish uchun tizimga kiring."}</p><br />
            <a href={user ? "#books" : "#login"} className="main-btn">{user ? "Kitoblarni ko‘rish" : "Kirish"}</a>
          </div>
        )}
      </div>
    </main>
  );
}

function Reader({ books }) {
  const [id, setId] = useState(books[0]?.id);
  const [size, setSize] = useState(16);
  const [sepia, setSepia] = useState(false);
  const book = books.find((b) => b.id === id) || books[0];
  return (
    <main className="section page-content">
      <div className="section-heading"><div><span className="small-title">Online kutubxona</span><h1>Kitob o‘qish</h1></div></div>
      <div className="reader-layout">
        <aside className="reader-sidebar">
          <h3 className="title-with-icon"><Icon name="book" size={18} /> Kitob tanlang</h3>
          {books.map((b) => (
            <button key={b.id} className={"reader-book " + (book?.id === b.id ? "selected" : "")} onClick={() => setId(b.id)}>
              <BookCoverArt book={b} size="sm" />
              <span>{b.title}</span>
            </button>
          ))}
        </aside>
        <article className={"reading-area " + (sepia ? "sepia" : "")}>
          <div className="reading-toolbar">
            <span>{book ? book.title : "Kitob yo‘q"}</span>
            <div className="toolbar-btns">
              <button onClick={() => setSize(Math.max(12, size - 2))}>A-</button>
              <button onClick={() => setSize(size + 2)}>A+</button>
              <button onClick={() => setSepia(!sepia)} aria-label="Sepia rejim"><Icon name="sun" size={15} /></button>
            </div>
          </div>
          {book && (
            <div className="reading-text" style={{ fontSize: size }}>
              <h2>{book.title}</h2>
              <p><strong>Muallif:</strong> {book.author}</p>
              <p style={{ whiteSpace: "pre-line" }}>{book.text}</p>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}

function Cart({ user, items, remove, order }) {
  if (!user) return (
    <main className="section page-content">
      <div className="empty-message">
        <div className="empty-icon"><Icon name="cart" size={30} /></div>
        <p>Savatni ko‘rish uchun tizimga kiring.</p><br />
        <a href="#login" className="main-btn">Kirish</a>
      </div>
    </main>
  );
  const total = items.reduce((s, b) => s + Number(b.price), 0);
  return (
    <main className="section page-content">
      <div className="section-heading">
        <div><span className="small-title">Xaridlaringiz</span><h1 className="title-with-icon"><Icon name="cart" size={26} /> Mening savatim</h1></div>
        <a href="#books" className="main-btn">Kitob tanlash <Icon name="plus" size={15} /></a>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {items.length ? items.map((b, i) => (
            <div className="cart-item" key={i}>
              <div className="cart-item-info">
                <BookCoverArt book={b} size="sm" />
                <div><h3>{b.title}</h3><p>{price(b.price)}</p></div>
              </div>
              <button className="remove-btn btn-with-icon" onClick={() => remove(i)}><Icon name="trash" size={14} /> O‘chirish</button>
            </div>
          )) : (
            <div className="empty-message">
              <div className="empty-icon"><Icon name="cart" size={30} /></div>
              <p>Savatingiz hozircha bo‘sh.</p>
            </div>
          )}
        </div>
        <div className="cart-summary">
          <h2>Buyurtma ma'lumotlari</h2>
          <div className="summary-row"><span>Kitoblar soni:</span><strong>{items.length}</strong></div>
          <div className="summary-row"><span>Jami:</span><strong>{price(total)}</strong></div>
          <button className="order-btn confirm-btn" onClick={() => (items.length ? order() : alert("Avval savatga kitob qo‘shing!"))}>
            Buyurtmani tasdiqlash <Icon name="arrow-right" size={15} />
          </button>
        </div>
      </div>
    </main>
  );
}

function Auth({ mode, onSubmit }) {
  const signup = mode === "signup";
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (signup && f.password.length < 6) return setErr("Parol kamida 6 ta belgidan iborat bo‘lsin.");
    setErr(onSubmit(f) || "");
  };
  return (
    <main className="section page-content">
      <form className="form-card" onSubmit={submit}>
        <h1>{signup ? "Ro‘yxatdan o‘tish" : "Tizimga kirish"}</h1>
        {signup && <label className="field">Ism<input required value={f.name} onChange={set("name")} /></label>}
        <label className="field">Email<input required type="email" value={f.email} onChange={set("email")} /></label>
        <label className="field">Parol<input required type="password" value={f.password} onChange={set("password")} /></label>
        {err && <div className="form-error">{err}</div>}
        <button className="order-btn confirm-btn" style={{ marginTop: 0 }}>{signup ? "Ro‘yxatdan o‘tish" : "Kirish"}</button>
        <p className="form-link">
          {signup ? <>Akkauntingiz bormi? <a href="#login">Kirish</a></> : <>Akkauntingiz yo‘qmi? <a href="#signup">Ro‘yxatdan o‘tish</a></>}
        </p>
      </form>
    </main>
  );
}

const EMPTY = { title: "", author: "", price: "", theme: "emerald", image: "", category: "roman", text: "" };

function Admin({ user, books, setBooks, orders, users, setOrders }) {
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [reading, setReading] = useState(null);

  if (user?.role !== "admin") return (
    <main className="section page-content">
      <div className="empty-message">
        <div className="empty-icon"><Icon name="lock" size={30} /></div>
        <p>Bu sahifa faqat admin uchun.</p><br />
        <a href="#login" className="main-btn">Kirish</a>
      </div>
    </main>
  );

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const reset = () => { setForm(EMPTY); setEditId(null); };
  const submit = (e) => {
    e.preventDefault();
    const data = { ...form, price: Number(form.price) };
    if (editId) setBooks(books.map((b) => (b.id === editId ? { ...b, ...data } : b)));
    else setBooks([...books, { ...data, id: Date.now() }]);
    reset();
  };
  const edit = (b) => { setEditId(b.id); setForm({ ...EMPTY, ...b }); window.scrollTo(0, 0); };
  const del = (b) => { if (confirm(`"${b.title}" o‘chirilsinmi?`)) { setBooks(books.filter((x) => x.id !== b.id)); if (editId === b.id) reset(); } };

  return (
    <main className="section page-content">
      <div className="section-heading"><div><span className="small-title">Boshqaruv</span><h1 className="title-with-icon"><Icon name="settings" size={26} /> Admin panel</h1></div></div>
      <div className="admin-grid">
        <form className="admin-card" onSubmit={submit}>
          <h2>{editId ? "Kitobni yangilash" : "Yangi kitob qo‘shish"}</h2>
          <label className="field">Nomi<input required value={form.title} onChange={set("title")} /></label>
          <label className="field">Muallif<input required value={form.author} onChange={set("author")} /></label>
          <div className="row2">
            <label className="field">Narxi (so‘m)<input required type="number" min="0" value={form.price} onChange={set("price")} /></label>
            <label className="field">Muqova rangi
              <select value={form.theme} onChange={set("theme")}>
                {Object.keys(COVER_THEMES).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </label>
          </div>
          <label className="field">Rasm URL (ixtiyoriy)<input placeholder="https://..." value={form.image} onChange={set("image")} /></label>
          <label className="field">Kategoriya
            <select value={form.category} onChange={set("category")}>
              {Object.entries(CATS).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
            </select>
          </label>
          <label className="field">Kitob matni<textarea rows="6" value={form.text} onChange={set("text")} /></label>
          <button className="order-btn confirm-btn" style={{ marginTop: 0 }}>{editId ? "Saqlash" : "Qo‘shish"}</button>
          {editId && <button type="button" className="ghost-btn" style={{ width: "100%", marginTop: 8 }} onClick={reset}>Bekor qilish</button>}
        </form>

        <div className="admin-card">
          <h2>Kitoblar ({books.length})</h2>
          <div className="table-wrap">
            <table className="admin-table">
              <thead><tr><th></th><th>Nomi</th><th>Muallif</th><th>Narxi</th><th>Amallar</th></tr></thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b.id}>
                    <td><BookCoverArt book={b} size="sm" /></td>
                    <td>{b.title}</td>
                    <td>{b.author}</td>
                    <td>{price(b.price)}</td>
                    <td>
                      <button className="tbl-btn" onClick={() => setReading(b)}>Read</button>
                      <button className="tbl-btn edit" onClick={() => edit(b)}>Update</button>
                      <button className="tbl-btn del" onClick={() => del(b)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AdminOrders orders={orders} users={users} setOrders={setOrders} />

      {reading && (
        <div className="modal-bg" onClick={() => setReading(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{reading.title}</h2>
            <p className="author">{reading.author} · {CATS[reading.category]} · {price(reading.price)}</p>
            <pre>{reading.text || "Matn kiritilmagan."}</pre>
            <button className="main-btn" onClick={() => setReading(null)}>Yopish</button>
          </div>
        </div>
      )}
    </main>
  );
}

const STEPS = ["Qabul qilindi", "Yo‘lda", "Yetkazildi"];
const COND = {
  ok: { label: "Butun, toza holatda", icon: "check" },
  folded: { label: "Buklangan", icon: "alert" },
  torn: { label: "Yirtilgan", icon: "x" },
  wet: { label: "Ho‘l / dog‘ tushgan", icon: "droplet" },
};

function Account({ user, orders, setOrders }) {
  if (!user) return (
    <main className="section page-content">
      <div className="empty-message">
        <div className="empty-icon"><Icon name="user" size={30} /></div>
        <p>Kabinetni ko‘rish uchun tizimga kiring.</p><br />
        <a href="#login" className="main-btn">Kirish</a>
      </div>
    </main>
  );
  const mine = orders.filter((o) => o.userId === user.id);
  const done = mine.filter((o) => o.status === 2).length;
  const send = (id, report) => setOrders(orders.map((o) => (o.id === id ? { ...o, report } : o)));
  return (
    <main className="section page-content">
      <div className="section-heading"><div><span className="small-title">Mijoz kabineti · {user.email}</span><h1 className="title-with-icon"><Icon name="user" size={26} /> {user.name}</h1></div></div>
      <div className="stats">
        <div className="stat"><b>{mine.length}</b><span>Buyurtmalar</span></div>
        <div className="stat"><b>{mine.length - done}</b><span>Jarayonda</span></div>
        <div className="stat"><b>{done}</b><span>Yetkazilgan</span></div>
      </div>
      <h2 className="sub-h">Buyurtmalarim</h2>
      {mine.length ? mine.map((o) => <OrderCard key={o.id} o={o} send={send} />) : (
        <div className="empty-message">
          <div className="empty-icon"><Icon name="package" size={30} /></div>
          <p>Hali buyurtma yo‘q.</p><br />
          <a href="#books" className="main-btn">Kitob tanlash</a>
        </div>
      )}
    </main>
  );
}

function OrderCard({ o, send }) {
  const [cond, setCond] = useState("ok");
  const [note, setNote] = useState("");
  return (
    <div className="order-card">
      <div className="order-top">
        <div><strong>Buyurtma #{String(o.id).slice(-5)}</strong><small>{o.date}</small></div>
        <strong className="book-price">{price(o.total)}</strong>
      </div>
      <p className="order-items">{o.items.map((i) => i.title).join(" · ")}</p>
      <div className="timeline">
        {STEPS.map((t, i) => (
          <div key={i} className={"step " + (i <= o.status ? "on" : "")}>
            <i>{i <= o.status ? <Icon name="check" size={14} /> : i + 1}</i>
            <span>{t}</span>
          </div>
        ))}
      </div>
      {o.status < 2 && <p className="hint">Kitob yetib kelgach, shu yerda uning holatini (butun, buklangan yoki yirtilgan) bildirasiz.</p>}
      {o.status === 2 && o.report && (
        <div className="report done">
          <span className={"cond " + o.report.cond}>
            <Icon name={COND[o.report.cond]?.icon || "check"} size={14} /> {COND[o.report.cond]?.label}
          </span>
          {o.report.note && <p>{o.report.note}</p>}
          <small>Javobingiz uchun rahmat!</small>
        </div>
      )}
      {o.status === 2 && !o.report && (
        <div className="report">
          <h3>Kitob qanday holatda yetib keldi?</h3>
          <div className="cond-opts">
            {Object.entries(COND).map(([k, t]) => (
              <button type="button" key={k} className={"cond-opt btn-with-icon " + (cond === k ? "sel" : "")} onClick={() => setCond(k)}>
                <Icon name={t.icon} size={14} /> {t.label}
              </button>
            ))}
          </div>
          <label className="field"><textarea rows="2" placeholder="Qo‘shimcha izoh (ixtiyoriy)" value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <button className="order-btn" onClick={() => send(o.id, { cond, note })}>Yuborish</button>
        </div>
      )}
    </div>
  );
}

function AdminOrders({ orders, users, setOrders }) {
  const setStatus = (id, status) => setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
  return (
    <div className="admin-card" style={{ marginTop: 22 }}>
      <h2 className="title-with-icon"><Icon name="package" size={20} /> Buyurtmalar ({orders.length})</h2>
      {orders.length === 0 ? <p className="hint">Hozircha buyurtma yo‘q.</p> : (
        <div className="table-wrap">
          <table className="admin-table">
            <thead><tr><th>Mijoz</th><th>Kitoblar</th><th>Jami</th><th>Holat</th><th>Mijoz xabari</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{users.find((u) => u.id === o.userId)?.name || "—"}</td>
                  <td className="wrap">{o.items.map((i) => i.title).join(", ")}</td>
                  <td>{price(o.total)}</td>
                  <td>
                    <select className="status-sel" value={o.status} onChange={(e) => setStatus(o.id, Number(e.target.value))}>
                      {STEPS.map((t, i) => <option key={i} value={i}>{t}</option>)}
                    </select>
                  </td>
                  <td className="wrap">
                    {o.report ? (
                      <span className={"cond " + o.report.cond}>
                        <Icon name={COND[o.report.cond]?.icon || "check"} size={13} /> {COND[o.report.cond]?.label}{o.report.note ? " — " + o.report.note : ""}
                      </span>
                    ) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
