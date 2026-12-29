import SkillMark from './SkillMark';
import './Skills.css';

const SKILLS = [
  { mark: 'react', name: 'React', use: 'Front end of SOM', featured: true },
  { mark: 'reactNative', name: 'React Native', use: 'CLI and Expo' },
  { mark: 'node', name: 'Node.js', use: 'Back end of Restocare' },
  { mark: 'javascript', name: 'JavaScript', use: 'In every project' },
  { mark: 'typescript', name: 'TypeScript', use: 'Safer, typed code' },
  { mark: 'express', name: 'Express', use: 'Routes and APIs' },
  { mark: 'html', name: 'HTML and CSS', use: 'Pages and layouts' },
  { mark: 'git', name: 'Git', use: 'With GitHub' },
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
            From the first screen to the last query. I also use Bootstrap, C, C++, Excel, GCP and
            Claude Code.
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
