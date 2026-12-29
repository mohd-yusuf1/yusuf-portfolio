import { useEffect, useRef } from 'react';
import Header from './Header';
import Icon from './Icon';
import Silk from './Silk';
import useReducedMotion from '../hooks/useReducedMotion';
import { RESUME } from '../data/profile';
import { withBase } from '../utils/paths';
import './Hero.css';

const SCREENS = [
  { name: 'back', src: '/images/projects/raah-e-aakhirah.jpg', alt: 'Raah-e-Aakhirah website', width: 1260, height: 784 },
  { name: 'middle', src: '/images/projects/som.jpg', alt: 'SOM dashboard', width: 908, height: 374 },
  { name: 'front', src: '/images/projects/rma.jpg', alt: 'RMA dashboard', width: 1436, height: 769 },
];

export default function Hero() {
  const stage = useRef(null);
  const frame = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const tilt = (event) => {
    if (reducedMotion || event.pointerType === 'touch' || frame.current) return;
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = Math.min(1, event.clientY / 800) * 2 - 1;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      stage.current?.style.setProperty('--tilt-x', `${(9 - y * 5).toFixed(1)}deg`);
      stage.current?.style.setProperty('--tilt-y', `${(-21 + x * 8).toFixed(1)}deg`);
    });
  };

  return (
    <section id="top" className="hero" onPointerMove={tilt}>
      <Silk variant="hero" />
      <Header />
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <h1 className="display metal">
            Full stack <br />
            developer
          </h1>
          <p>
            I’m Yusuf, from New Delhi. I build web apps, mobile apps and data pipelines, put them
            live and keep them running.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              View my work
              <Icon name="arrow" />
            </a>
            <a href={withBase(RESUME)} download className="btn">
              Download CV
              <Icon name="download" />
            </a>
          </div>
        </div>

        <div className="hero-screens">
          <div className="hero-stage" ref={stage}>
            {SCREENS.map((screen) => (
              <div key={screen.name} className={`screen screen-${screen.name}`}>
                <div className="screen-bar" aria-hidden="true"><i /><i /><i /></div>
                <img src={withBase(screen.src)} alt={screen.alt} width={screen.width} height={screen.height} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
