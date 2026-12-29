import './Wave.css';

const CURVES = {
  dip: 'M0 24C190 40 260 186 520 176C800 164 900 60 1130 76C1290 88 1370 60 1440 20',
  swell: 'M0 60C160 10 330 6 540 74C760 146 960 190 1170 126C1300 86 1370 60 1440 72',
  rise: 'M0 130C200 190 420 170 640 96C860 22 1100 10 1440 96',
  fall: 'M0 90C260 20 460 40 700 110C960 186 1210 180 1440 60',
};

const LINES = {
  light: { count: 7, gap: 9, strength: 0.5 },
  dark: { count: 8, gap: 8, strength: 0.8 },
};

// Curved divider. `to` is the theme of the section below it. A `clear` wave lets
// the ribbons of the neighbouring section show through.
export default function Wave({ curve, to, clear = false }) {
  const d = CURVES[curve];
  const fillsTop = curve === 'fall';
  const lines = LINES[to];

  return (
    <svg
      className={`wave wave-to-${to} ${clear ? 'wave-clear' : ''}`}
      aria-hidden="true"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
    >
      <path className="wave-fill" d={`${d}${fillsTop ? 'V-1H0Z' : 'V201H0Z'}`} />
      {!fillsTop &&
        Array.from({ length: lines.count }, (_, i) => (
          <path
            key={i}
            className="wave-line"
            d={d}
            transform={`translate(0 ${lines.gap * (i + 1)})`}
            opacity={lines.strength * (1 - i / lines.count)}
          />
        ))}
    </svg>
  );
}
