function Hero() {
  return (
    <section className="hero" id="home">
      <p className="eyebrow">
        PORTFOLIO · COMPUTER SCIENCE
      </p>

      <h1>
        Hello, I'm <span>Mary.</span>
      </h1>

      <p className="hero-description">
        Computer Science & Biomedical Informatics graduate who
        loves building things with code.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          View projects
        </a>

        <a href="#contact" className="btn btn-outline">
          Get in touch
        </a>
      </div>
    </section>
  );
}

export default Hero;