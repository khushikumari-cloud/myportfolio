
import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <p className="section-tag">MY JOURNEY</p>

        <h2>
          Learning & <span>Experience</span>
        </h2>

        <div className="experience-card">
          <div className="experience-dot"></div>

          <div className="experience-details">
            <span className="experience-date">
              CURRENTLY LEARNING
            </span>

            <h3>Full-Stack Web Development</h3>

            <p>
              Building my skills in frontend and backend development
              through practical coding exercises and projects.
            </p>

            <div className="experience-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>PHP</span>
              <span>Laravel</span>
              <span>React</span>
              <span>MySQL</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;
