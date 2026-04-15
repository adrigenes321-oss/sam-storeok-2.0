import React from "react";
import "./styles.css";

type Category =
  | "Audio"
  | "Tecnología"
  | "Cables"
  | "Cargadores"
  | "Combos"
  | "Parlantes"
  | "Belleza";

type Product = {
  id: number;
  name: string;
  category: Category;
  price: string;
  oldPrice: string;
  badge: string;
  desc: string;
  emoji: string;
  image?: string;
};

type Combo = {
  title: string;
  price: string;
  desc: string;
  image?: string;
};

const phone = "5492257547451";
const brandLogo = "/images/logo.jpeg";

const products: Product[] = [
  { id: 0, name: "Smartwatch", category: "Tecnología", price: "$18.000", oldPrice: "$21.000", badge: "Tendencia", desc: "Reloj inteligente moderno, práctico y con gran estilo para todos los días.", emoji: "⌚", image: "/images/smartwatch.jpeg" },
  { id: 1, name: "Auriculares Bluetooth 895B", category: "Audio", price: "$11.500", oldPrice: "$13.500", badge: "Nuevo", desc: "Auriculares inalámbricos TWS con diseño moderno, estuche con display y excelente sonido.", emoji: "🎧", image: "/images/895b.jpeg" },
  { id: 2, name: "Auriculares Bluetooth Air 31", category: "Audio", price: "$10.500", oldPrice: "$12.500", badge: "Nuevo", desc: "Auriculares inalámbricos Ultrapods Max con display digital y gran batería.", emoji: "🎧", image: "/images/air31.jpeg" },
  { id: 3, name: "Auriculares M11 con cable", category: "Audio", price: "$2.000", oldPrice: "$2.500", badge: "Más vendidos", desc: "Auriculares con cable 3.5mm. Precio mayorista: 3 por $1.800 c/u y 5 por $1.500 c/u.", emoji: "🎧", image: "/images/M11.jpeg" },
  { id: 4, name: "Auriculares Bluetooth M20", category: "Audio", price: "$12.000", oldPrice: "$14.000", badge: "Oferta", desc: "Conexión rápida, gran autonomía y diseño moderno.", emoji: "🎵", image: "/images/m20.jpeg" },
  { id: 5, name: "Auriculares Bluetooth M45", category: "Audio", price: "$15.000", oldPrice: "$18.000", badge: "Top", desc: "Auriculares inalámbricos con ENC, sonido HiFi y diseño gamer moderno.", emoji: "🎶", image: "/images/m45.jpeg" },
  { id: 6, name: "Micrófono inalámbrico K8", category: "Tecnología", price: "$15.000", oldPrice: "$18.000", badge: "Nuevo", desc: "Micrófono inalámbrico ideal para grabar, streaming y contenido en celular.", emoji: "🎤", image: "/images/microfono.jpeg" },
  { id: 7, name: "Auriculares P47 vincha", category: "Audio", price: "$10.500", oldPrice: "$12.500", badge: "Oferta", desc: "Auriculares Bluetooth con vincha, cómodos y con buen sonido.", emoji: "🎧", image: "/images/p47.jpeg" },
  { id: 8, name: "Cable iPhone CYRO", category: "Cables", price: "$6.000", oldPrice: "$7.500", badge: "Nuevo", desc: "Cable Lightning de carga rápida, resistente y confiable.", emoji: "🔌", image: "/images/cable-iphone.jpeg" },
  { id: 9, name: "Cable Tipo C Fast Charge", category: "Cables", price: "$5.000", oldPrice: "$6.500", badge: "Nuevo", desc: "Cable USB a Tipo C con carga rápida y buena durabilidad.", emoji: "⚡", image: "/images/cable-tipo-c.jpeg" },
  { id: 10, name: "Cargador 30W Intensify", category: "Cargadores", price: "$9.000", oldPrice: "$11.000", badge: "Recomendado", desc: "Cargador rápido 30W con puertos USB y Tipo C.", emoji: "🔋", image: "/images/cargador.jpeg" },
  { id: 11, name: "Combo cargador + cable Tipo C", category: "Combos", price: "$12.000", oldPrice: "$14.500", badge: "Combo ahorro", desc: "Incluye cargador 30W + cable Tipo C. Ideal para uso diario.", emoji: "📦", image: "/images/combo-tipoc-producto.jpeg" },
  { id: 12, name: "Combo cargador + cable iPhone", category: "Combos", price: "$13.000", oldPrice: "$15.500", badge: "Combo ahorro", desc: "Cargador 30W + cable Lightning. Pack completo listo para usar.", emoji: "📱", image: "/images/combo-iphone-producto.jpeg" },
  { id: 13, name: "Parlante Bluetooth para ducha", category: "Parlantes", price: "$10.000", oldPrice: "$12.000", badge: "Ideal regalo", desc: "Parlante resistente al agua con ventosa, perfecto para baño o exteriores.", emoji: "🚿", image: "/images/parlante-ducha.jpeg" },
  { id: 14, name: "Parlante GTS-1867", category: "Parlantes", price: "$13.000", oldPrice: "$15.500", badge: "Potencia", desc: "Parlante portátil con luces RGB y excelente sonido.", emoji: "🔊", image: "/images/parlante-gts-1867.jpeg" },
  { id: 15, name: "Planchita de pelo Exxtra Tech", category: "Belleza", price: "$22.000", oldPrice: "$25.000", badge: "Belleza", desc: "Planchita para el cabello, práctica y eficiente para uso diario.", emoji: "✨", image: "/images/planchita.jpeg" },
  { id: 16, name: "Secador de pelo 2000W", category: "Belleza", price: "$23.000", oldPrice: "$26.000", badge: "Potente", desc: "Secador de pelo 2000W, ideal para un secado rápido y profesional.", emoji: "💨", image: "/images/secador.png" },
];

const combos: Combo[] = [
  { title: "Combo Smartwatch + P47", price: "$25.000", desc: "Smartwatch + auriculares P47. Combo ideal para uso diario o regalo.", image: "/images/combo-smartwatch-p47.jpeg" },
  { title: "Combo cargador + Tipo C", price: "$12.000", desc: "Cargador 30W + cable Tipo C. Pack completo listo para usar.", image: "/images/combo-tipoc-real.jpeg" },
  { title: "Combo cargador + iPhone", price: "$13.000", desc: "Cargador 30W + cable Lightning. Ideal para iPhone.", image: "/images/combo-iphone-real.jpeg" },
  { title: "Combo Peluquería", price: "$38.000", desc: "Secador + planchita. Combo ideal para cuidado personal o regalo.", image: "/images/combo-belleza.jpeg" },
];

function waLink(productName: string, price?: string) {
  const text = `Hola! 👋 Quiero comprar *${productName}*${price ? ` por ${price}` : ""}. Lo vi en sam.storeok. ¿Tenés stock?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function comboLink(comboTitle: string, price?: string) {
  const text = `Hola! 👋 Me interesa el *${comboTitle}*${price ? ` por ${price}` : ""}. Lo vi en sam.storeok. ¿Está disponible?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function badgeColor(category: Category) {
  if (category === "Tecnología") return "#dbe8cc";
  if (category === "Belleza") return "#f6d9df";
  if (category === "Parlantes") return "#d8e7f5";
  return "#efe9dd";
}

function ProductImage({ emoji, name, image }: { emoji: string; name: string; image?: string }) {
  if (image) {
    return <img src={image} alt={name} className="product-image" />;
  }

  return (
    <div className="product-fallback">
      <div className="product-fallback-emoji">{emoji}</div>
      <div>Foto real de {name}</div>
    </div>
  );
}

export default function App() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="page">
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="pill">Tienda online</div>
              <h1 className="hero-title">sam.storeok</h1>
              <div className="hero-copy">
                <p className="hero-text">
                  🚀 Bienvenidos a Sam.Storeok 🚀 Tu lugar para conseguir buenos precios en tecnología, accesorios y productos tendencia 📱🔥
                </p>
                <p className="hero-md">📩 Consultanos por MD</p>
              </div>

              <div className="hero-actions">
                <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent("Hola! 👋 Quiero comprar en sam.storeok. ¿Tenés stock?")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  💬 Comprar por WhatsApp
                </a>
                <a href="#productos" className="btn btn-outline">
                  🛒 Ver catálogo
                </a>
              </div>

              <div className="hero-features">
                {[
                  ["Compra simple", "Atención rápida y venta directa por WhatsApp."],
                  ["Catálogo variado", "Audio, cables, parlantes, belleza y accesorios."],
                  ["Estilo natural", "Colores claros y una imagen más cálida para tu marca."],
                ].map(([title, desc]) => (
                  <div key={title} className="feature-card">
                    <div className="feature-title">{title}</div>
                    <div className="feature-desc">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="logo-wrap">
              <div className="logo-card">
                <img src={brandLogo} alt="Logo sam.storeok" className="logo-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-label">Top ventas</div>
        <h2 className="section-title">Productos destacados</h2>

        <div className="grid featured-grid">
          {featuredProducts.map((product) => (
            <div key={`featured-${product.id}`} className="card">
              <ProductImage emoji={product.emoji} name={product.name} image={product.image} />
              <h3 className="card-title">{product.name}</h3>
              <div className="card-row">
                <span className="card-price">{product.price}</span>
                <a href={waLink(product.name, product.price)} target="_blank" rel="noreferrer" className="btn btn-small">
                  Pedir
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-label">Promos</div>
        <h2 className="section-title">Combos imperdibles</h2>

        <div className="grid combo-grid">
          {combos.map((combo) => (
            <div key={combo.title} className="card">
              {combo.image && <img src={combo.image} alt={combo.title} className="combo-image" />}
              <div className="promo-pill">Promo</div>
              <h3 className="combo-title">{combo.title}</h3>
              <p className="combo-desc">{combo.desc}</p>
              <div className="card-row">
                <span className="card-price">{combo.price}</span>
                <a href={comboLink(combo.title, combo.price)} target="_blank" rel="noreferrer" className="btn btn-small">
                  Pedir
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="productos" className="container section section-bottom">
        <div className="section-label">Catálogo</div>
        <h2 className="section-title">Productos disponibles</h2>
        <p className="section-copy">Explorá todo el catálogo y comprá directo por WhatsApp.</p>

        <div className="grid products-grid">
          {products.map((product) => (
            <div key={product.id} className="card product-card">
              <ProductImage emoji={product.emoji} name={product.name} image={product.image} />

              <div className="badge-row">
                <span className="category-badge" style={{ background: badgeColor(product.category) }}>
                  {product.category}
                </span>
                <span className="status-badge">{product.badge}</span>
              </div>

              <h3 className="product-title">{product.name}</h3>
              <p className="product-desc">{product.desc}</p>

              <div className="price-row">
                <span className="card-price">{product.price}</span>
                <span className="old-price">{product.oldPrice}</span>
              </div>

              <a href={waLink(product.name, product.price)} target="_blank" rel="noreferrer" className="btn btn-primary btn-full">
                💬 Comprar
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="footer-cta">
        <div className="container footer-grid">
          <div>
            <div className="section-label">Atención directa</div>
            <h2 className="section-title">¿Listo para comprar?</h2>
            <p className="section-copy">
              Escribinos por WhatsApp y te respondemos con stock, medios de pago y coordinación de entrega.
            </p>
          </div>

          <div className="footer-action">
            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent("Hola! 👋 Quiero comprar en sam.storeok. ¿Tenés stock?")}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-large"
            >
              💬 Ir a WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
