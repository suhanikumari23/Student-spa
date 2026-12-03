
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "./Home.css";

function Home() {
  const { studentName, setStudentName } = useContext(AppContext);

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-text">
          <span className="tag">WELCOME TO EDUVERSE</span>

          <h1>
            Unlock Your Potential.
            <span> Shape Your Future.</span>
          </h1>

          <p>
            Education is the foundation of success.
            Discover new opportunities, develop valuable skills,
            and turn your ambitions into achievements with EduVerse.
          </p>

          <div className="student-input">
            <input
              type="text"
              placeholder="Enter your name"
              value={studentName || ""}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>

          <div className="hero-buttons">
            <Link to="/courses" className="primary-btn">
              Explore Courses →
            </Link>

            <Link to="/about" className="secondary-btn">
              Discover More
            </Link>
          </div>

          {studentName && (
            <p className="welcome-message">
              Welcome to EduVerse, {studentName}!
            </p>
          )}

          <div className="hero-trust">
            <span>✓ Learn at your own pace</span>
            <span>✓ Build your future</span>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200"
            alt="Students learning together"
          />

          <div className="floating-card">
            <span>🎓</span>
            <div>
              <strong>Keep Learning</strong>
              <small>Your future starts today</small>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="stats-section">
        <div className="stat-item">
          <h2>100%</h2>
          <p>Learning Focus</p>
        </div>

        <div className="stat-item">
          <h2>24/7</h2>
          <p>Learn Anytime</p>
        </div>

        <div className="stat-item">
          <h2>∞</h2>
          <p>Growth Opportunities</p>
        </div>

        <div className="stat-item">
          <h2>1 Goal</h2>
          <p>Your Success</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="section-heading">
          <span className="tag">WHY EDUVERSE?</span>
          <h2>Everything You Need to Grow</h2>
          <p>
            Build knowledge, discover your strengths,
            and prepare for a brighter future.
          </p>
        </div>

        <div className="card-grid">

          <article className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700"
              alt="Library and books"
            />
            <div className="feature-content">
              <span className="card-icon">📚</span>
              <h3>Learning Resources</h3>
              <p>
                Access educational resources and
                discover new areas of knowledge.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
              alt="Digital learning"
            />
            <div className="feature-content">
              <span className="card-icon">💡</span>
              <h3>Skill Development</h3>
              <p>
                Strengthen your abilities and
                develop skills for tomorrow.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700"
              alt="Students collaborating"
            />
            <div className="feature-content">
              <span className="card-icon">🚀</span>
              <h3>Career Growth</h3>
              <p>
                Explore opportunities and
                prepare yourself for future success.
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="home-about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000"
            alt="University students studying"
          />
        </div>

        <div className="about-content">
          <span className="tag">ABOUT EDUVERSE</span>

          <h2>
            More Than Education.
            <span> A Journey Towards Excellence.</span>
          </h2>

          <p>
            EduVerse is designed to inspire students to
            learn continuously, explore their interests,
            and build confidence in their abilities.
          </p>

          <p>
            We believe every student deserves the opportunity
            to learn, grow, and create a successful future.
          </p>

          <Link to="/about" className="primary-btn">
            Know About Us →
          </Link>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <span className="tag">YOUR FUTURE BEGINS HERE</span>

        <h2>Ready to Start Your Learning Journey?</h2>

        <p>
          Take the next step towards your goals.
          Explore our courses and discover your potential.
        </p>

        <Link to="/courses" className="cta-btn">
          Explore Courses →
        </Link>
      </section>

    </main>
  );
}

export default Home;
