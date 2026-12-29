import SkillMark from './SkillMark';
import './Skills.css';

const SKILLS = [
  { mark: 'react', name: 'React', use: 'Front end of SOM', featured: true },
  { mark: 'reactNative', name: 'React Native', use: 'CLI and Expo' },
  { mark: 'node', name: 'Node.js', use: 'APIs, with Express' },
  { mark: 'javascript', name: 'JavaScript', use: 'In every project' },
  { mark: 'sql', name: 'SQL', use: 'Schemas, joins, fast queries', featured: true },
  { mark: 'postgres', name: 'PostgreSQL', use: 'Behind SOM' },
  { mark: 'mysql', name: 'MySQL', use: 'Behind RMA' },
  { mark: 'php', name: 'PHP', use: 'Back end of RMA' },
  { mark: 'python', name: 'Python', use: 'Cleaning and moving data' },
  { mark: 'pyspark', name: 'PySpark', use: 'ETL transforms' },
  { mark: 'databricks', name: 'Databricks', use: 'Running pipelines' },
  { mark: 'aws', name: 'AWS', use: 'EC2, RDS, S3, CloudFront' },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="skills-inner wrap">
        <div className="skills-copy">
          <h2 className="display section-title metal">What I build with</h2>
          <p>
            From the first screen to the last query. I also use Express, HTML5, CSS3, Bootstrap, C,
            C++, Excel, GCP, Git, GitHub and Claude Code.
          </p>
        </div>
        <ul className="skills-grid">
          {SKILLS.map((skill) => (
            <li key={skill.name} className={`skill ${skill.featured ? 'skill-featured' : ''}`}>
              <SkillMark name={skill.mark} />
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
