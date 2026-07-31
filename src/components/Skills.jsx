import './Skills.css';
import { Icon } from "@iconify/react";

const SKILLS = [
  { name: "JavaScript", icon: "logos:javascript" },
  { name: "Python", icon: "logos:python" },
  { name: "Php",  icon: "logos:php"},
  { name: "React", icon: "logos:react" },
  { name: "Node.js", icon: "logos:nodejs-icon" },
  { name: "Express.js", icon: "simple-icons:express" },
  { name: "PostgreSQL", icon: "logos:postgresql" },
  { name: "MySQL", icon: "logos:mysql" },
  { name: "AWS", icon: "logos:aws" },
  { name: "HTML5", icon: "logos:html-5" },
  { name: "CSS3", icon: "logos:css-3" },
  { name: "Git", icon: "logos:git-icon" },
  { name: "PySpark", icon: "logos:apache-spark", learning: true },
  { name: "Databricks", icon: "simple-icons:databricks", learning: true },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-head">
        <span className="section-eyebrow">My Skills</span>
        <h2 className="section-title">Technologies I work with</h2>
      </div>

      <div className="skills-grid">
        {SKILLS.map((skill) => (
          <div className={`skill-card ${skill.learning ? 'learning' : ''}`} key={skill.name}>
            <div className="mark">
              <Icon
                icon={skill.icon}
                width="42"
                height="42"
              />
            </div>
            <div className="name">{skill.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
