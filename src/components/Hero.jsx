
import { ArrowUpRight, ArrowRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  const technologies = [
    "PHP",
    "Laravel",
    "React",
    "MySQL",
    "Node.js"
  ];

  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <span className="hero-intro">
            HELLO, I'M
          </span>

          <h1>
            A Full-Stack
            <span>Developer.</span>
          </h1>

          <h2>
            Backend Developer | Web Developer
          </h2>

          <p className="hero-description">
            I build responsive web applications and
            dynamic backend solutions using PHP,
            Laravel, React and modern web technologies.
            I enjoy learning, solving problems and
            turning ideas into practical applications.
          </p>

          {/* BUTTONS */}

          <div className="hero-buttons">

            <a href="#projects" className="hero-primary-btn">
              Explore My Work
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Contact Me
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* TECHNOLOGY BADGES */}

          <div className="hero-tech">
            {["PHP", "Laravel", "React", "MySQL", "Node.js"].map((tech) => (
              <span className="tech-badge" key={tech}>
                {tech}
              </span>
            ))}
          </div>

        </div>

        {/* RIGHT PROFILE IMAGE */}

        <div className="hero-image-container">

          <div className="hero-image-border">
            <img
              src="/profile.png"
              alt="My professional profile"
              className="hero-image"
            />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
