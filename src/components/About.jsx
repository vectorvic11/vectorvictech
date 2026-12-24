import './About.css';
import img1 from '../assets/image1.jpeg';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">

        {/* IMAGE LEFT */}
        <div className="about-image">
          <div className="image-box">
            <img
              src={img1}
              alt="Victor Osita — Founder of VectorVic Tech"
            />
          </div>
        </div>

        {/* CONTENT RIGHT */}
        <div className="about-content">
          <span className="about-label">About VectorVic Tech</span>

          <h2 className="about-title">
            Designing with intent.<br />
            Building with craft.
          </h2>

          <p className="about-text">
            Founded by <strong>Victor Osita</strong>, VectorVic Tech helps
            service businesses across the USA, UK, Caribbean, and Europe solve
            the “invisible website” problem.
          </p>

          <p className="about-text">
            If your business has strong customer reviews but isn’t ranking on
            Google or converting visitors on mobile, we build the direct path to
            get you there—engineering ultra-fast websites, custom apps, and
            Local SEO Schema with 95+ Google PageSpeed scores that turn searches
            into calls and bookings.
          </p>

          <div className="stats">
            <div className="stat">
              <h3>6+</h3>
              <p>Projects Shipped</p>
            </div>

            <div className="stat">
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>

            <div className="stat">
              <h3>95+</h3>
              <p>Average PageSpeed Score</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}