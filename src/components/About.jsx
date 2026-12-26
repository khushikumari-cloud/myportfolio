import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <p className="section-tag">ABOUT ME</p>

        <h2>
          Get to Know <span>Me</span>
        </h2>

        <div className="about-content">
          <div className="about-text">
            <h3>I'm a Full-Stack Developer</h3>

            <p>
              I enjoy building responsive websites and web applications.
              I work with frontend and backend technologies to create
              practical and user-friendly solutions.
            </p>

            <p>
              I'm continuously learning new technologies, improving
              my coding skills, and working on projects that help me
              grow as a developer.
            </p>
          </div>

          <div className="about-info">
            <div className="info-card">
              <h3>Frontend</h3>
              <p>Creating responsive and interactive user interfaces.</p>
            </div>

            <div className="info-card">
              <h3>Backend</h3>
              <p>Working with server-side logic and databases.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;