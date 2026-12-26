
import "./Contact.css";
import { Mail, Code2, BriefcaseBusiness, Send } from "lucide-react";
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <p className="section-tag">GET IN TOUCH</p>

        <h2>
          Let's Work <span>Together</span>
        </h2>

        <p className="contact-intro">
          Have a project idea or an opportunity to discuss?
          Feel free to connect with me. I'd love to hear from you.
        </p>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Connect</h3>

            <p>
              I'm open to discussing web development projects,
              internships and learning opportunities.
            </p>

            <a
              href="khushikumari98775@gmail.com"
              className="contact-link"
            >
              <Mail />
              <span>khushikumari98775@gmail.com</span>
            </a>

            <a
              href="https://github.com/khushikumari-cloud/mywebsite"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <Code2 />
              <span>GitHub Profile</span>
            </a>

            <a
              href="https://www.linkedin.com/in/khushi-kumari-225349361/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <BriefcaseBusiness />
              <span>LinkedIn Profile</span>
            </a>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Your Email" required />

            <input type="text" placeholder="Subject" required />

            <textarea
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>

            <button
              type="button"
              onClick={() =>
                alert("Contact form backend will be connected in the next step.")
              }
            >
              Send Message <Send size={18} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
