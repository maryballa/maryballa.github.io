function About() {
  const skills = [
    "Java",
    "C",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "MATLAB",
    "Arduino",
    "Linux",
    "MySQL",
    "Computer Vision",
    "Embedded Systems"
  ];

  return (
    <section className="section about" id="about">

      <p className="eyebrow">ABOUT</p>

      <div className="about-layout">

        {/* LEFT COLUMN */}
        <div className="about-left">

          <h2>
            A bit about <span>me.</span>
          </h2>

          <p className="about-intro">
            I'm a Computer Science and Biomedical Informatics
            graduate from the University of Thessaly, passionate
            about technology and creating things that make a
            difference.
          </p>

          <p className="about-description">
            During my studies, I worked on projects ranging
            from embedded devices and computer vision to
            systems programming and web applications.
          </p>

          <p className="about-description">
            I enjoy turning ideas into working software,
            exploring new technologies and continuously
            learning new things.
          </p>

          <div className="about-highlight">
            <span>✦</span>
            Always curious. Always learning.
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="about-right">

          <div className="education-card">

            <div className="card-icon">🎓</div>

            <p className="card-label">EDUCATION</p>

            <h3>University of Thessaly</h3>

            <p className="degree">
              B.Sc. in Computer Science and Biomedical Informatics
            </p>

            <span className="education-tag">
              Bachelor's Degree
            </span>

          </div>

          <div className="skills-card">

            <p className="card-label">TECHNICAL SKILLS</p>

            <h3>Technologies I work with</h3>

            <div className="about-skills">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
