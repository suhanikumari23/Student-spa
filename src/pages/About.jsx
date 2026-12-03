function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-text">
          <span className="tag">DISCOVER EDUVERSE</span>
          <h1>About <span>Eduverse</span></h1>
          <p>
            A place where curiosity meets knowledge and every
            learning journey creates new possibilities.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000"
          alt="University students celebrating graduation"
        />
      </section>

      <section className="who-section">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
          alt="Students collaborating in a classroom"
        />

        <div>
          <span className="tag">WHO WE ARE</span>
          <h2>Making Learning Meaningful</h2>
          <p>
            Learnora is a student learning portal designed to make
            learning simple, engaging, and accessible. We bring
            educational resources and skill-development ideas
            together to support students in their learning journey.
          </p>
        </div>
      </section>

      <section className="mission-grid">
        <article className="mission-card">
          <div className="card-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To encourage students to learn new things, develop
            practical skills, and become confident learners.
          </p>
        </article>

        <article className="mission-card">
          <div className="card-icon">🌟</div>
          <h2>Our Vision</h2>
          <p>
            To create a learning environment where every student
            feels encouraged to explore knowledge and grow.
          </p>
        </article>
      </section>

      <section className="values-section">
        <span className="tag">WHAT MATTERS TO US</span>
        <h2>Our Core Values</h2>
        <p className="section-description">
          The principles that shape the Learnora learning experience.
        </p>

        <div className="card-grid">
          <article className="value-card">
            <div className="card-icon">📖</div>
            <h3>Learning</h3>
            <p>Building knowledge through continuous learning.</p>
          </article>

          <article className="value-card">
            <div className="card-icon">💡</div>
            <h3>Creativity</h3>
            <p>Encouraging fresh ideas and creative thinking.</p>
          </article>

          <article className="value-card">
            <div className="card-icon">🌱</div>
            <h3>Growth</h3>
            <p>Supporting personal and academic development.</p>
          </article>

          <article className="value-card">
            <div className="card-icon">🤝</div>
            <h3>Collaboration</h3>
            <p>Learning and sharing knowledge together.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default About;