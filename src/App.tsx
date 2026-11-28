
import { useState } from 'react'
import './App.css'

const dishes = [
  {
    name: 'Truffle Risotto',
    category: 'Main',
    description: 'Creamy risotto, black truffle, parmesan',
    price: '€24',
    image: 'photo-1476124369491-e7addf5db371',
  },
  {
    name: 'Beef Tenderloin',
    category: 'Main',
    description: 'Premium beef, seasonal vegetables, red wine sauce',
    price: '€38',
    image: 'photo-1546833999-b9f581a1996d',
  },
  {
    name: 'Burrata',
    category: 'Starter',
    description: 'Fresh burrata, tomatoes, basil, olive oil',
    price: '€16',
    image: 'photo-1608039829572-78524f79c4c7',
  },
  {
    name: 'Chocolate Fondant',
    category: 'Dessert',
    description: 'Warm chocolate cake, vanilla ice cream',
    price: '€14',
    image: 'photo-1606313564200-e75d5e30476c',
  },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [bookingSent, setBookingSent] = useState(false)

  const categories = ['All', 'Starter', 'Main', 'Dessert']

  const filteredDishes =
    activeCategory === 'All'
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory)

  function handleBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBookingSent(true)
  }

  return (
    <main>
      <header className="navbar">
        <a href="#home" className="logo">LUMIÈRE<span>.</span></a>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={mobileMenu ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>Our Story</a>
          <a href="#menu" onClick={() => setMobileMenu(false)}>Menu</a>
          <a href="#reservation" onClick={() => setMobileMenu(false)}>Contact</a>
        </nav>

        <a href="#reservation" className="nav-button">Book a Table</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">A TASTE OF EXCELLENCE</p>
          <h1>Where Taste<br />Meets <em>Art.</em></h1>
          <p className="hero-description">
            An unforgettable dining experience, created
            with passion, elegance and the finest ingredients.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="primary-button">Explore Menu</a>
            <a href="#about" className="text-button">Discover Our Story ↗</a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>EST. 2026</span>
          <span>FINE DINING · MODERN CUISINE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro section" id="about">
        <p className="eyebrow">WELCOME TO LUMIÈRE</p>
        <h2>More than a meal.<br /><em>A moment to remember.</em></h2>
        <p>
          We believe great food brings people together.
          Every dish tells a story, every ingredient has a purpose,
          and every visit is an opportunity to create something special.
        </p>
      </section>

      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR SELECTION</p>
            <h2>Discover Our <em>Menu</em></h2>
          </div>
          <p>Carefully selected ingredients.<br />Unforgettable flavours.</p>
        </div>

        <div className="categories">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? 'category active' : 'category'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="dish-grid">
          {filteredDishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <img
                src={`https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=800&q=85`}
                alt={dish.name}
              />
              <div className="dish-info">
                <div>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                </div>
                <span className="dish-price">{dish.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience">
        <div className="experience-content">
          <p className="eyebrow">THE LUMIÈRE EXPERIENCE</p>
          <h2>Made with passion.<br /><em>Served with love.</em></h2>
          <p>
            From the first ingredient to the final presentation,
            we pay attention to every detail.
          </p>
          <a href="#reservation" className="primary-button">Join Us</a>
        </div>
      </section>

      <section className="reservation section" id="reservation">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR TABLE AWAITS</p>
            <h2>Make a <em>Reservation</em></h2>
          </div>
          <p>Good food. Great company.<br />An evening worth remembering.</p>
        </div>

        {bookingSent ? (
          <div className="booking-success">
            <h3>Thank you!</h3>
            <p>Your demo reservation has been submitted.</p>
            <button onClick={() => setBookingSent(false)}>
              Make another reservation
            </button>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleBooking}>
            <label>
              Your Name
              <input type="text" placeholder="Full name" required />
            </label>
            <label>
              Email Address
              <input type="email" placeholder="your@email.com" required />
            </label>
            <label>
              Date
              <input type="date" required />
            </label>
            <label>
              Guests
              <select defaultValue="2">
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </label>
            <button type="submit" className="primary-button">
              Request a Table ↗
            </button>
          </form>
        )}
        <p className="form-note">
          * Demonstration form. No real reservation is sent.
        </p>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">LUMIÈRE<span>.</span></a>
        <p>Fine dining. Beautiful moments.</p>
        <p>© 2026 LUMIÈRE. Portfolio demonstration project.</p>
      </footer>
    </main>
  )
}

export default App
