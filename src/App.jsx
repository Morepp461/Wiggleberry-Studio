import { useState } from 'react';

const products = [
  { id: 1, emoji: '🔤', title: 'Alphabet Adventure', detail: 'Trace, spot & discover letters', tag: 'EARLY LEARNING', color: 'peach', pages: '25+ playful pages' },
  { id: 2, emoji: '🐻', title: 'Counting Critters', detail: 'Little numbers, big discoveries', tag: 'NUMBERS & COUNTING', color: 'mint', pages: '20+ playful pages' },
  { id: 3, emoji: '🖍️', title: 'Color & Create', detail: 'A happy place for big ideas', tag: 'CREATIVE PLAY', color: 'lilac', pages: '18+ playful pages' },
];

function Sparkle({ className = '' }) {
  return <span aria-hidden="true" className={`sparkle ${className}`}>✦</span>;
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span>✿</span></span>;
}

function ProductCard({ product }) {
  return (
    <article className={`product-card ${product.color}`}>
      <div className="product-art">
        <span className="art-sticker">{product.tag}</span>
        <span className="product-emoji" aria-hidden="true">{product.emoji}</span>
        <span className="art-doodle doodle-one">✳</span>
        <span className="art-doodle doodle-two">✦</span>
        <div className="paper-stack">
          <div className="paper-line wide"></div><div className="paper-line"></div>
          <div className="paper-drawing">{product.id === 1 ? 'A B C' : product.id === 2 ? '1 2 3' : '♡ ☆ ○'}</div>
          <div className="paper-line short"></div>
        </div>
      </div>
      <div className="product-info">
        <div className="product-meta">{product.pages}</div>
        <h3>{product.title}</h3>
        <p>{product.detail}</p>
        <span className="coming-pill"><span></span> Coming soon</span>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement"><span>🌼</span> Little pages, big imaginations <span className="announcement-heart">♥</span></div>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Wiggleberry Studio home" onClick={closeMenu}>
          <BrandMark />
          <span className="brand-name">wiggleberry<span>studio</span></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          <a href="#shop" onClick={closeMenu}>Shop printables</a>
          <a href="#why-wiggleberry" onClick={closeMenu}>Why Wiggleberry?</a>
          <a href="#about" onClick={closeMenu}>Our little story</a>
          <a className="nav-cta" href="#shop" onClick={closeMenu}>Explore the fun <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span>✷</span> MADE FOR LITTLE LEARNERS</div>
            <h1>Little pages.<br /><em>Big</em> imaginations.</h1>
            <p className="hero-description">A sprinkle of fun, a dash of discovery, and lots of room to grow. Meet printable activities that make learning feel like play.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#shop">Find your next fun thing <span>→</span></a>
              <a className="text-link" href="#why-wiggleberry">Get to know us <span>↗</span></a>
            </div>
            <div className="hero-note"><span className="tiny-avatars">🐻 🐸 🐰</span><span>Made for curious kids & the grown-ups cheering them on.</span></div>
          </div>
          <div className="hero-visual" aria-label="Illustration of colorful printable activity sheets">
            <div className="sun-shape"></div>
            <div className="hero-star star-a">✦</div><div className="hero-star star-b">✳</div>
            <div className="hero-flower">✿</div>
            <div className="hero-sheet sheet-back"><span>LET'S PLAY!</span><div className="sheet-scribbles">♡ ☆ ○</div></div>
            <div className="hero-sheet sheet-front">
              <div className="sheet-label">TODAY'S LITTLE ADVENTURE</div>
              <div className="rainbow"><i></i><i></i><i></i></div>
              <div className="sheet-letters"><b>A</b><b>B</b><b>C</b></div>
              <div className="sheet-caption">Trace • Color • Smile</div>
            </div>
            <div className="hero-bubble bubble-one">Yay!</div>
            <div className="hero-bubble bubble-two">✧</div>
            <div className="hero-ground"></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Our values">
          <div><span>✿</span> Screen-free fun</div><i>•</i><div><span>♡</span> Made with care</div><i>•</i><div><span>✦</span> Learn through play</div>
        </section>

        <section className="shop-section section-wrap" id="shop">
          <div className="section-heading">
            <div><div className="eyebrow"><span>✷</span> THE FUN STARTS HERE</div><h2>A little something<br className="mobile-break" /> for every <em>curious mind.</em></h2></div>
            <p>Thoughtful printable activities for tiny hands, bright ideas, and lovely little learning moments.</p>
          </div>
          <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
          <div className="collection-note"><span>🌱</span><p><strong>Our first collection is growing!</strong><br />We're putting the finishing touches on our very first printable play packs.</p></div>
        </section>

        <section className="why-section" id="why-wiggleberry">
          <div className="why-inner section-wrap">
            <div className="why-illustration"><div className="blob blob-back"></div><div className="blob blob-front"><span>✿</span></div><div className="why-spark">✦</div><div className="why-heart">♡</div><div className="why-cloud">little<br />by little</div></div>
            <div className="why-copy">
              <div className="eyebrow"><span>♡</span> A LITTLE MORE ABOUT THE MAGIC</div>
              <h2>Learning is better<br />when it feels like <em>play.</em></h2>
              <p>We believe the best little moments can start with a pencil, a curious question, and a page full of possibilities. That's why we're creating cheerful printables that invite children to explore at their own pace.</p>
              <div className="value-list">
                <div><span className="value-icon peach-icon">✿</span><span><b>Playful by nature</b><small>Activities that make room for curiosity.</small></span></div>
                <div><span className="value-icon mint-icon">♡</span><span><b>Easy for grown-ups</b><small>Simple print-and-play moments at home.</small></span></div>
                <div><span className="value-icon lilac-icon">✦</span><span><b>Made with care</b><small>Thoughtful pages for little learners.</small></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-card">
            <div className="about-deco">✿　✦　♡</div>
            <div className="eyebrow"><span>🌼</span> HELLO FROM WIGGLEBERRY</div>
            <h2>A happy little corner<br />for <em>growing minds.</em></h2>
            <p>Wiggleberry Studio is a tiny world of printable play, made to help families turn everyday moments into little adventures. We're just getting started, and we're so glad you're here.</p>
            <a href="#shop" className="button button-light">See what's growing <span>→</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="brand footer-brand"><BrandMark /><span className="brand-name">wiggleberry<span>studio</span></span></a>
        <p>Made for little learners, with a whole lot of heart. <span>♥</span></p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Wiggleberry Studio</span><span>Little pages, big imaginations.</span></div>
      </footer>
    </div>
  );
}
