import './Skills.css';

const skills = [
  "Local SEO Optimization",
  "Google Business Profile Setup",
  "95+ PageSpeed Engineering",
  "AI-Search Visibility",
  "High-Converting Landing Pages",
  "React & Vite",
  "Tailwind CSS",
  "TypeScript & JavaScript",
  "HTML5 & CSS3",
  "Mobile App Development",
  "Node.js",
  "Custom CMS & Dashboards",
  "Payment Integrations (Stripe)",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <div className="skills-header">
          <span className="toolkit-label">CAPABILITIES</span>
          <h2 className="skills-main-title">Tech stack &amp; expertise</h2>
        </div>

        <div className="skills-flex">
          {skills.map((skill, index) => (
            <div key={index} className="skill-pill">
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}