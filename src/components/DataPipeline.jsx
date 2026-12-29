import { Fragment } from 'react';
import Icon from './Icon';
import './DataPipeline.css';

const STAGES = [
  {
    name: 'Extract',
    body: 'Raw CRM and ERP data comes in and is stored as Delta tables.',
    tools: 'Bronze layer: Python, SQL',
  },
  {
    name: 'Transform',
    body: 'Each source is cleaned, standardised and checked, with types put right.',
    tools: 'Silver layer: PySpark, SQL',
    featured: true,
  },
  {
    name: 'Load',
    body: 'Customers, products and sales become a model that’s ready for analysis.',
    tools: 'Gold layer: SQL, Databricks',
  },
];

export default function DataPipeline() {
  return (
    <section id="data" className="data">
      <div className="data-inner wrap">
        <div className="section-head">
          <h2 className="display section-title metal">Data pipelines too</h2>
          <p>
            I’m moving into data engineering. ETL_with_Databricks is my own project: one pipeline
            that takes raw sales data all the way to clean, usable tables.
          </p>
        </div>
        <ol className="pipeline">
          {STAGES.map((stage, i) => (
            <Fragment key={stage.name}>
              {i > 0 && <li className="pipe" aria-hidden="true"><i /><i /></li>}
              <li className={`stage ${stage.featured ? 'stage-featured' : ''}`}>
                <h3 className="display">{stage.name}</h3>
                <p>{stage.body}</p>
                <p className="stage-tools">{stage.tools}</p>
              </li>
            </Fragment>
          ))}
        </ol>
        <a
          href="https://github.com/mohd-yusuf1/ETL_With_Databricks"
          target="_blank"
          rel="noopener"
          className="btn btn-primary"
        >
          See the project on GitHub
          <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
