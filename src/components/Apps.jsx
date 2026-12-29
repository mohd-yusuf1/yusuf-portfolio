import { useState } from 'react';
import AppVideo from './AppVideo';
import Icon from './Icon';
import './Apps.css';

const APPS = [
  {
    name: 'Restocare',
    frame: 'wide',
    line: 'Chefs, repairs and cleaning, booked from one app',
    body: 'Restaurants book on-demand chefs, technicians, plumbers, electricians and cleaning staff. I built the app and its Node.js backend, with separate staging and production.',
    facts: ['React Native CLI, Node.js, Hostinger', 'Live on the Play Store and App Store'],
    clip: '/videos/restocare-clip.mp4',
    video: '/videos/restocare-full.mp4',
    poster: '/images/apps/restocare.jpg',
    label: 'Restocare app: choosing hours, payment and a confirmed chef booking',
    length: '1:50',
  },
  {
    name: 'XpiaVU',
    frame: 'phone',
    line: 'Security cameras, live on your phone',
    body: 'Watch every camera, save snapshots, share access with family, and add a camera by scanning its code.',
    facts: ['React Native, Expo'],
    clip: '/videos/xpiavu-clip.mp4',
    video: '/videos/xpiavu-full.mp4',
    poster: '/images/apps/xpiavu.jpg',
    label: 'XpiaVU app: live cameras, a closer look and saving a snapshot',
    length: '1:00',
  },
];

function AppShowcase({ app }) {
  const [full, setFull] = useState(false);

  return (
    <article className={`app app-${app.frame}`}>
      <div className="app-frame">
        <AppVideo
          clip={app.clip}
          video={app.video}
          poster={app.poster}
          label={app.label}
          full={full}
          onEnded={() => setFull(false)}
        />
      </div>
      <div className="app-copy">
        <h3 className="display">{app.name}</h3>
        <p className="app-line">{app.line}</p>
        <p className="app-text">{app.body}</p>
        <ul className="app-facts">
          {app.facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
        <button type="button" onClick={() => setFull(!full)}>
          <Icon name="play" size={18} />
          {full ? 'Back to the short clip' : `Watch the full video, ${app.length}`}
        </button>
      </div>
    </article>
  );
}

export default function Apps() {
  return (
    <section id="apps" className="apps light">
      <div className="apps-inner wrap">
        <div className="section-head">
          <h2 className="display section-title">Apps you can hold</h2>
          <p>Two mobile apps: one on the React Native CLI, one on Expo.</p>
        </div>
        <div className="apps-row">
          {APPS.map((app) => <AppShowcase key={app.name} app={app} />)}
        </div>
      </div>
    </section>
  );
}
