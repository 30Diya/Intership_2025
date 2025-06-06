import React from 'react';
import './AboutPage.css';
import Button from '../components/Button';

// ✅ Gallery image array
const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1571513800374-df1bbe650e56?w=600&auto=format&fit=crop&q=60',
    alt: 'Inspirational fashion',
  },
  {
    src: 'https://images.unsplash.com/photo-1614631446501-abcf76949eca?w=600&auto=format&fit=crop&q=60',
    alt: 'Inspirational wardrobe',
  },
  {
    src: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600&auto=format&fit=crop&q=60',
    alt: 'Inspirational style',
  },
  {
    src: 'https://images.unsplash.com/photo-1635279474047-ab3cda78bbe8?w=600&auto=format&fit=crop&q=60',
    alt: 'Inspirational runway',
  },
  {
    src: 'https://images.unsplash.com/photo-1653875842174-429c1b467548?w=600&auto=format&fit=crop&q=60',
    alt: 'Inspirational minimal',
  },
  {
    src: 'https://images.unsplash.com/photo-1591567462127-1f25099900ab?w=600&auto=format&fit=crop&q=60',
    alt: 'Inspirational outfit',
  },
];

// ✅ Testimonials
const testimonials = [
  {
    id: 1,
    name: 'Sophia',
    role: 'Style Enthusiast',
    quote:
      'AI Fashion Style Advisor totally changed how I shop and dress. I feel more confident every day!',
    img: 'https://randomuser.me/api/portraits/women/11.jpg',
    rating: 5,
  },
  {
    id: 2,
    name: 'Emily',
    role: 'Fashion Blogger',
    quote:
      'Personalized recommendations are spot-on! It’s like having a stylist in my pocket.',
    img: 'https://randomuser.me/api/portraits/women/12.jpg',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ava',
    role: 'Trend Follower',
    quote:
      'I discovered new styles I never thought I’d love. Super intuitive and stylish!',
    img: 'https://randomuser.me/api/portraits/women/13.jpg',
    rating: 5,
  },
];

const AboutPage = () => {
  const handleDiscoverClick = () => alert('Discover More clicked!');
  const handleStartPlanningClick = () => alert('Start Styling clicked!');

  return (
    <main className="about-fullscreen">
      {/* Hero Section */}
      <section className="hero-section" aria-labelledby="hero-heading">
        <h1 id="hero-heading">About AI Fashion Style Advisor</h1>
      </section>

      {/* Image Highlights */}
      <section className="image-grid" aria-label="Highlight Images">
        <img
          src="https://images.unsplash.com/photo-1651336492616-4eebfdd995d7?w=600&auto=format&fit=crop&q=60"
          alt="Fashion consultant helping a customer"
          loading="lazy"
        />
        <img
          src="https://images.unsplash.com/photo-1651335794520-fb1066d93a84?w=600&auto=format&fit=crop&q=60"
          alt="Digital wardrobe app interface"
          loading="lazy"
        />
      </section>

      {/* Mission */}
      <section className="mission-section" aria-labelledby="mission-heading">
        <h2 id="mission-heading">Empowering Personal Style Through AI</h2>
        <p>
          AI Fashion Style Advisor is your intelligent companion for effortless,
          personalized styling. Our platform blends advanced machine learning
          with fashion expertise to offer outfit suggestions that suit your body
          type, preferences, and lifestyle.
        </p>
        <Button type="button" name="Discover More" onClick={handleDiscoverClick} />
      </section>

      {/* AI Styling Section */}
      <section className="adventure-banner" aria-labelledby="ai-styling-heading">
        <h2 id="ai-styling-heading">Smart. Stylish. Seamless.</h2>
        <p>
          From casual wear to special occasions, our AI engine adapts to your
          evolving taste. Discover curated looks, seasonal trends, and
          confidence-boosting recommendations — all in one place.
        </p>
        <Button
          type="button"
          name="Start Styling"
          onClick={handleStartPlanningClick}
        />
      </section>

      {/* Testimonials */}
      <section className="testimonials" aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading">What Our Users Say</h2>
        <div className="testimonial-cards">
          {testimonials.map(({ id, name, role, quote, img, rating }) => (
            <article className="testimonial-card" key={id}>
              <img
                src={img}
                alt={`${name}, ${role}`}
                className="testimonial-avatar"
                loading="lazy"
              />
              <blockquote className="testimonial-quote">“{quote}”</blockquote>
              <div className="testimonial-stars">{'⭐'.repeat(rating)}</div>
              <h4 className="testimonial-user">{name}</h4>
              <span className="testimonial-role">{role}</span>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery" aria-label="Inspiration Gallery">
        {galleryImages.map(({ src, alt }, i) => (
          <figure key={i}>
            <img src={src} alt={alt} loading="lazy" />
            <figcaption className="sr-only">{alt}</figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
};

export default AboutPage;
