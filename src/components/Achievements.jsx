
import "./Achievements.css";

function Achievements() {
  const achievements = [
    {
      number: "01",
      title: "1-Year Full-Stack Development Internship",
      description:
        "Gained practical experience in full-stack web development and worked with PHP, Laravel, MySQL, JavaScript, Bootstrap, React and AJAX.",
      type: "Professional Experience",
    },
    {
      number: "02",
      title: "CodeCrafter 3.0 Hackathon",
      description:
        "Participated in the hackathon organized at CT University, working on the UrbanSolve project focused on urban and community-related problems.",
      type: "Hackathon Participation",
    },
    {
      number: "03",
      title: "Frontend & Team Collaboration",
      description:
        "Contributed to frontend development, UI design, presentation and project coordination while collaborating with team members.",
      type: "Technical & Team Skills",
    },
  ];

  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">
        <p className="section-tag">MY MILESTONES</p>

        <h2>
          Achievements & <span>Recognition</span>
        </h2>

        <p className="achievements-description">
          Experiences and milestones that have contributed
          to my professional and technical growth.
        </p>

        <div className="achievements-grid">
          {achievements.map((item) => (
            <div className="achievement-card" key={item.number}>
              <span className="achievement-number">
                {item.number}
              </span>

              <p className="achievement-type">{item.type}</p>

              <h3>{item.title}</h3>

              <p className="achievement-description">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
