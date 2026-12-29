import './Header.css';

const NAV_LINKS = [
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#apps', label: 'Apps' },
  { href: '#data', label: 'Data' },
  { href: '#journey', label: 'Journey' },
];

export default function Header() {
  return (
    <header className="header wrap">
      <a href="#top" className="brand">Yusuf</a>
      <nav className="nav" aria-label="Main">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
        <a href="#contact" className="nav-cta">Let’s talk</a>
      </nav>
    </header>
  );
}
