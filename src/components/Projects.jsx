
import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "College Project",
      category: "Web Development",
      description:
        "A college web development project created using PHP, HTML, CSS and Bootstrap, focusing on building a responsive website.",
      technologies: ["PHP", "HTML", "CSS", "Bootstrap"],
    },
    {
      number: "02",
      title: "Smart Gym Management System",
      category: "Laravel Development",
      description:
        "A gym management system developed using Laravel. This project helped me gain practical experience in backend development and database integration.",
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    },
    {
      number: "03",
      title: "Inventory Management System",
      category: "MERN Stack",
      description:
        "An inventory management application developed using the MERN stack, providing practical experience with full-stack JavaScript development.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <p className="section-tag">MY WORK</p>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <p className="projects-description">
          Here are some projects I have developed while learning
          and improving my development skills.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-number">
                PROJECT {project.number}
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
