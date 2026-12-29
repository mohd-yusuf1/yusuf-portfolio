import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import './Header.css';

const NAV_LINKS = [
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#apps', label: 'Apps' },
  { href: '#data', label: 'Data' },
  { href: '#journey', label: 'Journey' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointerDown = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header wrap" ref={header}>
      <a href="#top" className="brand">Yusuf</a>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? 'close' : 'menu'} size={26} />
      </button>
      <nav id="main-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>{link.label}</a>
        ))}
        <a href="#contact" className="nav-cta" onClick={close}>Let’s talk</a>
      </nav>
    </header>
  );
}
