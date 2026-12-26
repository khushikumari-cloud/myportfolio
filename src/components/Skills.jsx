
import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
    },
    {
      title: "Backend Development",
      skills: ["PHP", "Laravel", "Node.js", "Express.js"],
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB"],
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "REST API"],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <p className="section-tag">MY EXPERTISE</p>

        <h2>
          Technical <span>Skills</span>
        </h2>

        <p className="skills-description">
          Technologies and tools I use while learning and building web
          applications.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
