const label = (text, y, size) => (
  <text x="24" y={y} textAnchor="middle" fontWeight="800" fontSize={size} fill="currentColor" stroke="none">
    {text}
  </text>
);

const MARKS = {
  react: (
    <>
      <ellipse cx="24" cy="24" rx="21" ry="8" />
      <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" r="3.4" fill="currentColor" />
    </>
  ),
  reactNative: (
    <>
      <rect x="11" y="3" width="26" height="42" rx="6" />
      <ellipse cx="24" cy="23" rx="9" ry="3.6" />
      <ellipse cx="24" cy="23" rx="9" ry="3.6" transform="rotate(60 24 23)" />
      <ellipse cx="24" cy="23" rx="9" ry="3.6" transform="rotate(120 24 23)" />
      <path d="M21 39h6" />
    </>
  ),
  node: <><path d="M24 4L41 14V34L24 44L7 34V14Z" />{label('JS', 30, 16)}</>,
  javascript: <><rect x="6" y="6" width="36" height="36" rx="3" />{label('JS', 36, 18)}</>,
  typescript: <><rect x="6" y="6" width="36" height="36" rx="3" />{label('TS', 36, 18)}</>,
  express: <><circle cx="24" cy="24" r="20" />{label('ex', 30, 19)}</>,
  html: <path d="M15 13L4 24l11 11M33 13l11 11-11 11M28 8l-8 32" />,
  git: (
    <>
      <circle cx="14" cy="10" r="5" />
      <circle cx="14" cy="38" r="5" />
      <circle cx="35" cy="17" r="5" />
      <path d="M14 15v18M35 22c0 8-21 4-21 11" />
    </>
  ),
  sql: <><rect x="4" y="7" width="40" height="34" rx="4" /><path d="M4 16H44" />{label('SQL', 35, 15)}</>,
  postgres: (
    <>
      <ellipse cx="24" cy="11" rx="16" ry="6" />
      <path d="M8 11V37C8 40.5 15 43 24 43S40 40.5 40 37V11M8 24C8 27.5 15 30 24 30S40 27.5 40 24" />
    </>
  ),
  mysql: (
    <>
      <ellipse cx="24" cy="10" rx="16" ry="6" />
      <path d="M8 10V38C8 41.5 15 44 24 44S40 41.5 40 38V10" />
      {label('My', 34, 16)}
    </>
  ),
  php: <><ellipse cx="24" cy="24" rx="22" ry="13" />{label('php', 29, 16)}</>,
  python: <><path d="M17 15L7 24l10 9M31 15l10 9-10 9" />{label('py', 30, 15)}</>,
  pyspark: (
    <>
      <path d="M24 4l4.8 13.2L42 22l-13.2 4.8L24 40l-4.8-13.2L6 22l13.2-4.8Z" />
      <path d="M39 36v8M35 40h8" />
    </>
  ),
  databricks: <><path d="M24 5L42 15L24 25L6 15Z" /><path d="M6 24L24 34L42 24M6 33L24 43L42 33" /></>,
  aws: <>{label('aws', 25, 19)}<path d="M8 33C18 41 32 41 40 34M41 40L40.6 33.6L34 34" /></>,
};

export default function SkillMark({ name }) {
  return (
    <svg
      className="skill-mark"
      aria-hidden="true"
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {MARKS[name]}
    </svg>
  );
}
