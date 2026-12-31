
import { useMemo, useState } from 'react';

type Product = {
  id: number;
  name: string;
  category: string;
  gender: string;
  price: number;
  originalPrice: number;
  size: string;
  image: string;
  owner: string;
  tag: string;
  description: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'The Main Character Dress',
    category: 'Dresses',
    gender: 'Women',
    price: 299,
    originalPrice: 2499,
    size: 'S, M, L',
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700',
    owner: 'Closet by Riya',
    tag: 'TRENDING',
    description: 'A statement outfit for parties, birthdays and every occasion worth dressing up for.',
  },
  {
    id: 2,
    name: 'Oversized Streetwear Jacket',
    category: 'Jackets',
    gender: 'Unisex',
    price: 249,
    originalPrice: 1899,
    size: 'M, L, XL',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700',
    owner: 'Urban Closet',
    tag: 'COOL PICK',
    description: 'The perfect oversized layer to give your everyday look a streetwear upgrade.',
  },
  {
    id: 3,
    name: 'The Everyday Mini Bag',
    category: 'Bags',
    gender: 'Women',
    price: 199,
    originalPrice: 1599,
    size: 'One size',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700',
    owner: 'The Bag Edit',
    tag: 'POPULAR',
    description: 'A cute little bag that completes your brunch, date-night or party look.',
  },
  {
    id: 4,
    name: 'Classic Party Blazer',
    category: 'Jackets',
    gender: 'Men',
    price: 349,
    originalPrice: 2999,
    size: 'M, L, XL',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700',
    owner: 'The Style Room',
    tag: 'JUST IN',
    description: 'A smart statement blazer for parties, celebrations and special evenings.',
  },
  {
    id: 5,
    name: 'Retro Sneaker Moment',
    category: 'Shoes',
    gender: 'Unisex',
    price: 399,
    originalPrice: 3499,
    size: 'UK 5–9',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
    owner: 'Sneaker Society',
    tag: 'FAN FAVOURITE',
    description: 'Bring a little retro energy to your outfit with these standout sneakers.',
  },
  {
    id: 6,
    name: 'The Weekend Shirt',
    category: 'Tops',
    gender: 'Men',
    price: 199,
    originalPrice: 1299,
    size: 'S, M, L, XL',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700',
    owner: 'Closet by Arjun',
    tag: 'EASY STYLE',
    description: 'An easy-going shirt for weekend plans, casual dates and everyday styling.',
  },
  {
    id: 7,
    name: 'Pink Party Co-ord',
    category: 'Sets',
    gender: 'Women',
    price: 399,
    originalPrice: 2799,
    size: 'S, M, L',
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700',
    owner: 'Closet by Mehak',
    tag: 'HOT RIGHT NOW',
    description: 'A fun co-ord set for when you want your outfit to do all the talking.',
  },
  {
    id: 8,
    name: 'Statement Sunglasses',
    category: 'Accessories',
    gender: 'Unisex',
    price: 99,
    originalPrice: 899,
    size: 'One size',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700',
    owner: 'The Accessory Bar',
    tag: 'UNDER ₹100',
    description: 'A simple accessory that instantly makes an outfit more interesting.',
  },
];

const categories = ['All', 'Dresses', 'Tops', 'Jackets', 'Bags', 'Shoes', 'Sets', 'Accessories'];

function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeGender, setActiveGender] = useState('All');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [rentalDays, setRentalDays] = useState(3);
  const [showListForm, setShowListForm] = useState(false);
  const [listingName, setListingName] = useState('');
  const [listingEmail, setListingEmail] = useState('');
  const [notice, setNotice] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesGender =
        activeGender === 'All' || product.gender === activeGender || product.gender === 'Unisex';
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesGender && matchesSearch;
    });
  }, [search, activeCategory, activeGender]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const submitListing = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(`Thanks ${listingName}! We'll contact you about listing your items.`);
    setListingName('');
    setListingEmail('');
    setShowListForm(false);
  };

  const scrollToShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <div className="announcement">
        YOUR CLOSET CALLED. IT WANTS TO BE SHARED. ✳ FREE YOUR STYLE WITH LOOP.
      </div>

      <header className="navbar">
        <a className="logo" href="#" aria-label="LOOP home">
          LOOP<span>®</span>
          <small>FASHION GOES AROUND.</small>
        </a>

        <nav className="nav-links">
          <a href="#shop">EXPLORE</a>
          <a href="#how-it-works">HOW IT WORKS</a>
          <a href="#earn">EARN WITH LOOP</a>
        </nav>

        <div className="nav-actions">
          <button className="icon-button" onClick={scrollToShop} aria-label="Search">
            ⌕
          </button>
          <button
            className="icon-button wishlist-nav"
            onClick={() => {
              setActiveCategory('All');
              setActiveGender('All');
              setSearch('');
              scrollToShop();
            }}
            aria-label="Wishlist"
          >
            ♡ <span>{favorites.length}</span>
          </button>
          <button className="join-button" onClick={() => setShowListForm(true)}>
            JOIN THE LOOP ↗
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span>✳</span> THE NEW WAY TO DO FASHION</div>
            <h1>
              LOVE THE LOOK.
              <br />
              <span>RENT THE</span>
              <br />
              MOMENT.
            </h1>
            <p>
              New outfit for every mood. Without buying a whole new wardrobe.
              Discover, rent and repeat with LOOP.
            </p>
            <div className="hero-buttons">
              <button className="primary-button" onClick={scrollToShop}>
                FIND YOUR FIT <span>↗</span>
              </button>
              <a className="text-link" href="#how-it-works">HOW IT WORKS ↓</a>
            </div>
            <div className="hero-note">
              <span>✳</span> GOOD LOOKS. LESS SPENDING. MORE REPEATING.
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-yellow"></div>
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1100"
              alt="Fashion model wearing a stylish outfit"
            />
            <div className="hero-sticker">DON'T BUY IT.<br />LOOP IT!</div>
            <div className="hero-side-text">STYLE IS MEANT TO BE SHARED ✳</div>
            <div className="hero-caption">
              <strong>YOUR NEXT FAV FIT</strong>
              <span>IS JUST A LOOP AWAY.</span>
            </div>
          </div>
        </section>

        <section className="ticker" aria-label="LOOP slogan">
          <div>
            RENT IT <span>✳</span> WEAR IT <span>✳</span> LOVE IT <span>✳</span> RETURN IT <span>✳</span>
            RENT IT <span>✳</span> WEAR IT <span>✳</span> LOVE IT <span>✳</span> RETURN IT <span>✳</span>
          </div>
        </section>

        <section className="shop-section section-wrap" id="shop">
          <div className="section-heading">
            <div>
              <div className="eyebrow">YOUR NEXT OUTFIT IS WAITING</div>
              <h2>THE GOOD <span>STUFF.</span></h2>
            </div>
            <p>Big looks. Small rental prices.<br />Zero closet commitment.</p>
          </div>

          <div className="shop-toolbar">
            <div className="category-tabs">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? 'category-tab active' : 'category-tab'}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="gender-filter">
              <label htmlFor="gender">SHOP:</label>
              <select
                id="gender"
                value={activeGender}
                onChange={(event) => setActiveGender(event.target.value)}
              >
                <option value="All">Everyone</option>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>
          </div>

          <div className="search-row">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search outfits, bags, shoes..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <span className="search-hint">FIND YOUR NEXT LOOK</span>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap" onClick={() => setSelectedProduct(product)}>
                  <img src={product.image} alt={product.name} />
                  <span className={`product-tag tag-${index % 4}`}>{product.tag}</span>
                  <button
                    className={favorites.includes(product.id) ? 'favorite-button favorited' : 'favorite-button'}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleFavorite(product.id);
                    }}
                    aria-label={favorites.includes(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    {favorites.includes(product.id) ? '♥' : '♡'}
                  </button>
                  <button className="quick-view" onClick={() => setSelectedProduct(product)}>
                    QUICK VIEW ↗
                  </button>
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category} · {product.gender}</div>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <div>
                      <strong>₹{product.price}</strong><span> / 3 days</span>
                    </div>
                    <span className="original-price">₹{product.originalPrice}</span>
                  </div>
                  <div className="owner-name">↗ Listed by {product.owner}</div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <span>✳</span>
              <h3>NO LOOKS FOUND!</h3>
              <p>Try another search or category.</p>
              <button
                className="primary-button"
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All');
                  setActiveGender('All');
                }}
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </section>

        <section className="style-banner">
          <div className="style-banner-star">✳</div>
          <div>
            <p>ONE CLOSET. A MILLION POSSIBILITIES.</p>
            <h2>YOUR STYLE.<br /><span>YOUR RULES.</span></h2>
          </div>
          <div className="style-banner-right">
            <p>For the plans you made.<br />And the ones you haven't.</p>
            <button onClick={scrollToShop}>EXPLORE THE CLOSET ↗</button>
          </div>
        </section>

        <section className="how-section section-wrap" id="how-it-works">
          <div className="section-heading">
            <div>
              <div className="eyebrow">IT'S REALLY THAT EASY</div>
              <h2>THE LOOP <span>WAY.</span></h2>
            </div>
            <p>More outfits, less ownership.<br />Here's how we do it.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card step-pink">
              <span className="step-number">01</span>
              <div className="step-icon">⌕</div>
              <h3>FIND YOUR FIT</h3>
              <p>Scroll through amazing pieces listed by people and fashion stores.</p>
              <span className="step-doodle">✳</span>
            </div>
            <div className="step-card step-yellow">
              <span className="step-number">02</span>
              <div className="step-icon">♡</div>
              <h3>BOOK YOUR LOOK</h3>
              <p>Pick your dates, choose your favourite and book your rental.</p>
              <span className="step-doodle">↗</span>
            </div>
            <div className="step-card step-turquoise">
              <span className="step-number">03</span>
              <div className="step-icon">✦</div>
              <h3>WEAR. LOVE. REPEAT.</h3>
              <p>Show up, own the moment, return it and discover another look.</p>
              <span className="step-doodle">✳</span>
            </div>
          </div>
        </section>

        <section className="earn-section" id="earn">
          <div className="earn-image">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
              alt="Friends enjoying fashion and shopping"
            />
            <div className="earn-image-sticker">YOUR<br />CLOSET =<br />CASH!</div>
          </div>
          <div className="earn-copy">
            <div className="eyebrow">GOT GOOD STUFF? LET IT GO AROUND.</div>
            <h2>YOUR CLOSET<br />CAN <span>MAKE MONEY.</span></h2>
            <p>
              That dress you wore once? Those sneakers sitting in a box?
              Give your fashion a second life and earn every time someone rents it.
            </p>
            <ul>
              <li>✳ List clothes, bags, shoes and accessories.</li>
              <li>✳ Set your rental price and availability.</li>
              <li>✳ Earn from pieces you already own.</li>
            </ul>
            <button className="dark-button" onClick={() => setShowListForm(true)}>
              START EARNING WITH LOOP ↗
            </button>
          </div>
        </section>

        <section className="community-section section-wrap">
          <div className="community-top">
            <div>
              <div className="eyebrow">FASHION IS BETTER WHEN IT GOES AROUND</div>
              <h2>BE PART OF <span>THE LOOP.</span></h2>
            </div>
            <div className="community-bubble">GOOD STYLE<br />IS SHARED STYLE ♡</div>
          </div>
          <div className="community-stats">
            <div><strong>01</strong><span>DISCOVER SOMETHING NEW</span></div>
            <div><strong>∞</strong><span>WAYS TO STYLE IT</span></div>
            <div><strong>₹</strong><span>EARN FROM YOUR CLOSET</span></div>
            <div><strong>♡</strong><span>KEEP FASHION CIRCULATING</span></div>
          </div>
        </section>

        <section className="newsletter">
          <div className="newsletter-star">✳</div>
          <div>
            <p>THE LOOP LETTER</p>
            <h2>GOOD FITS. GOOD NEWS.</h2>
            <span>Get style drops, fresh finds and all things LOOP.</span>
          </div>
          <form onSubmit={(event) => {
            event.preventDefault();
            setNotice('You are on the list! Watch this space for LOOP updates.');
          }}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit">COUNT ME IN ↗</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <a className="logo footer-logo" href="#">LOOP<span>®</span></a>
          <p>Fashion goes around.<br />And around. And around.</p>
        </div>
        <div className="footer-links">
          <a href="#shop">EXPLORE</a>
          <a href="#how-it-works">HOW IT WORKS</a>
          <a href="#earn">EARN WITH LOOP</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LOOP. MADE FOR THE LOVE OF FASHION.</span>
          <span>RENT MORE. BUY LESS. LOOP MORE. ✳</span>
        </div>
      </footer>

      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>×</button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="modal-content">
              <div className="eyebrow">{selectedProduct.category} · {selectedProduct.gender}</div>
              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <p className="modal-owner">Listed by {selectedProduct.owner}</p>
              <p className="size-label">AVAILABLE SIZES: {selectedProduct.size}</p>
              <label className="rental-label" htmlFor="rental-days">CHOOSE RENTAL DURATION</label>
              <select
                id="rental-days"
                value={rentalDays}
                onChange={(event) => setRentalDays(Number(event.target.value))}
              >
                <option value={3}>3 days</option>
                <option value={5}>5 days</option>
                <option value={7}>7 days</option>
              </select>
              <div className="modal-price">
                <strong>₹{Math.round(selectedProduct.price * rentalDays / 3)}</strong>
                <span>for {rentalDays} days</span>
              </div>
              <button
                className="primary-button modal-book"
                onClick={() => {
                  setNotice(`${selectedProduct.name} added to your demo booking list!`);
                  setSelectedProduct(null);
                }}
              >
                BOOK THIS LOOK ↗
              </button>
              <small className="demo-note">DEMO PREVIEW · NO REAL PAYMENT WILL BE TAKEN</small>
            </div>
          </div>
        </div>
      )}

      {showListForm && (
        <div className="modal-backdrop" onClick={() => setShowListForm(false)}>
          <div className="list-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowListForm(false)}>×</button>
            <div className="eyebrow">LET YOUR CLOSET EARN</div>
            <h2>GET IN THE <span>LOOP.</span></h2>
            <p>Interested in listing your clothes, bags, shoes or accessories? Leave your details and we'll be in touch.</p>
            <form onSubmit={submitListing}>
              <label htmlFor="listing-name">YOUR NAME</label>
              <input
                id="listing-name"
                value={listingName}
                onChange={(event) => setListingName(event.target.value)}
                placeholder="Enter your name"
                required
              />
              <label htmlFor="listing-email">EMAIL ADDRESS</label>
              <input
                id="listing-email"
                type="email"
                value={listingEmail}
                onChange={(event) => setListingEmail(event.target.value)}
                placeholder="Enter your email"
                required
              />
              <button className="primary-button" type="submit">I'M INTERESTED ↗</button>
            </form>
          </div>
        </div>
      )}

      {notice && (
        <div className="notice" role="status">
          <span>{notice}</span>
          <button onClick={() => setNotice('')}>×</button>
        </div>
      )}
    </div>
  );
}

export default App;
