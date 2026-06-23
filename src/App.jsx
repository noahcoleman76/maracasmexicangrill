import React, { useEffect } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';
import { brand, contact, googleReviewsConfig, reviews, socialLinks } from './data/site.js';
import { menuCategories } from './data/menu.js';

const introSections = [
  {
    title: 'Who we are',
    image: '/photos/home1.jpg',
    fallbackImage:
      'https://cdn.prod.website-files.com/665bbe830fdb7c9f78d75d52/665bbe840fdb7c9f78d75d9e_4.jpg',
    text:
      'A vibrant Santaquin restaurant celebrating the culinary traditions of Mexico with warm hospitality, layered sauces, sizzling plates, and generous portions.',
  },
  {
    title: 'What we do',
    image: '/photos/home2.jpg',
    fallbackImage:
      'https://cdn.prod.website-files.com/665bbe830fdb7c9f78d75d52/665bbe840fdb7c9f78d75e21_15.jpg',
    text:
      'We take pride in our culinary craftsmanship and inviting atmosphere, dedicated to providing you with an unparalleled dining experience.',
  },
];

function ImageWithFallback({ src, fallback, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(event) => {
        if (fallback && event.currentTarget.src !== fallback) {
          event.currentTarget.src = fallback;
        }
      }}
    />
  );
}

function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      return;
    }

    window.requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [hash, pathname]);

  return null;
}

function Header() {
  return (
    <header className="site-header">
      <Link className="brand-link" to="/" aria-label="Maracas Mexican Grill home">
        <ImageWithFallback src={brand.headerLogo} fallback={brand.fallbackLogo} alt="" className="nav-logo" />
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <Link to="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-label="Maracas Mexican Grill">
      <video
        className="hero-media"
        poster={brand.heroPoster}
        autoPlay
        muted
        loop
        playsInline
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      >
        <source src={brand.heroVideo} type="video/mp4" />
      </video>
      <ImageWithFallback src={brand.heroPoster} fallback={brand.fallbackHero} alt="" className="hero-poster" />
      <div className="hero-shade" />
      <div className="hero-content">
        <ImageWithFallback src={brand.logo} fallback={brand.fallbackLogo} alt={brand.name} className="hero-logo" />
        <div className="hero-actions">
          <Link className="button primary" to="/menu">
            View menu <ArrowRight size={18} />
          </Link>
          <a className="button ghost" href={`tel:${contact.phone.replaceAll(' ', '')}`}>
            Call now <Phone size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function IntroSections() {
  return (
    <section className="split-section" id="about">
      {introSections.map((section) => (
        <article className="intro-feature" key={section.title}>
          <div className="intro-copy">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </div>
          <ImageWithFallback
            src={section.image}
            fallback={section.fallbackImage}
            alt=""
            className="intro-image"
          />
        </article>
      ))}
    </section>
  );
}

function MenuPreview() {
  return (
    <section className="section" id="menu-preview">
      <div className="section-heading">
        <p className="eyebrow">Menu preview</p>
        <h2>Jump straight to what sounds good.</h2>
      </div>
      <div className="preview-grid">
        {menuCategories.map((category) => (
          <Link className="preview-card" to={`/menu#${category.id}`} key={category.id}>
            <ImageWithFallback
              src={category.image}
              fallback={category.fallbackImage}
              alt=""
              className="preview-image"
            />
            <span>{category.title}</span>
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
    </section>
  );
}

function EventsCatering() {
  return (
    <section className="events-section">
      <div className="events-copy">
        <p className="eyebrow">Events and catering</p>
        <h2>Bring Maracas to the table.</h2>
        <p>
          Host family gatherings, team dinners, celebrations, and private events at the restaurant,
          or bring the Maracas experience to your own venue with in-house catering built around
          fresh Mexican favorites.
        </p>
        <div className="events-actions">
          <a className="button primary" href={`tel:${contact.phone.replaceAll(' ', '')}`}>
            Plan an event <Phone size={18} />
          </a>
          <a className="button ghost" href={contact.mapUrl} target="_blank" rel="noreferrer">
            Visit us <MapPin size={18} />
          </a>
        </div>
      </div>
      <div className="events-images" aria-label="Restaurant and catering photos">
        <ImageWithFallback src="/photos/outside.jpg" alt="Outside of Maracas Mexican Grill" className="event-image large" />
        <ImageWithFallback src="/photos/catering.jpg" alt="Maracas catering event" className="event-image" />
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section reviews-section">
      <div className="section-heading">
        <p className="eyebrow">Reviews</p>
        <h2>What guests are saying.</h2>
        <p>{googleReviewsConfig.note}</p>
      </div>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <Quote size={22} />
            <div className="stars" aria-label="5 star review">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={16} fill="currentColor" />
              ))}
            </div>
            <p>{review.text}</p>
            <strong>{review.name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function SocialAndContact() {
  return (
    <section className="contact-band" id="contact">
      <div className="social-panel">
        <p className="eyebrow">Follow</p>
        <h2>Stay close to the kitchen.</h2>
        <div className="social-links">
          {socialLinks.map((link) => {
            const Icon = link.label === 'Instagram' ? Instagram : Facebook;
            return (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
                <Icon size={22} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
      <div className="contact-panel">
        <p className="eyebrow">Contact</p>
        <h2>Visit Maracas in Santaquin.</h2>
        <div className="contact-list">
          <a href={contact.mapUrl} target="_blank" rel="noreferrer">
            <MapPin size={20} />
            <span>{contact.address}</span>
          </a>
          <a href={`tel:${contact.phone.replaceAll(' ', '')}`}>
            <Phone size={20} />
            <span>{contact.phone}</span>
          </a>
          <div>
            <Clock size={20} />
            <span>{contact.hours.join(' | ')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <IntroSections />
      <EventsCatering />
      <MenuPreview />
      <Reviews />
      <SocialAndContact />
    </>
  );
}

function MenuPage() {
  return (
    <main className="menu-page">
      <section className="menu-hero">
        <p className="eyebrow">Full menu</p>
        <h1>Mexican favorites, Santaquin style.</h1>
        <p>
          Browse the Maracas menu by section. These items are sourced from the current website and can
          be expanded with prices or specials later.
        </p>
        <div className="category-pills">
          {menuCategories.map((category) => (
            <a href={`#${category.id}`} key={category.id}>
              {category.title}
            </a>
          ))}
        </div>
      </section>

      <section className="menu-sections">
        {menuCategories.map((category) => (
          <article className="menu-category" id={category.id} key={category.id}>
            <div className="menu-category-header">
              <ImageWithFallback
                src={category.image}
                fallback={category.fallbackImage}
                alt=""
                className="menu-category-image"
              />
              <div>
                <p className="eyebrow">
                  <Utensils size={16} /> {category.items.length} selections
                </p>
                <h2>{category.title}</h2>
              </div>
            </div>
            <div className="menu-items">
              {category.items.map((item) => (
                <div className="menu-item" key={item.name}>
                  <div>
                    <h3>{item.name}</h3>
                    {item.description ? <p>{item.description}</p> : null}
                    {item.image ? (
                      <details className="menu-item-photo">
                        <summary>View photo</summary>
                        <ImageWithFallback src={item.image} alt={item.name} className="menu-item-image" />
                      </details>
                    ) : null}
                  </div>
                  <Sparkles size={18} />
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>{brand.name}</span>
      <span>{contact.address}</span>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
      <Footer />
    </div>
  );
}
