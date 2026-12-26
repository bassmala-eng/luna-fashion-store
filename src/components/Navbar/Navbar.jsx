import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const ticker = 'NEW SEASON ✦ FREE SHIPPING ✦ EASY RETURNS ✦ ';

export default function Navbar({ items = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onClick = (e) => {
      if (!headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);

    // cleanup
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const linkClass = ({ isActive }) => (isActive ? styles.active : '');

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} ref={headerRef}>
      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          <span>{ticker}</span>
          <span aria-hidden="true">{ticker}</span>
        </div>
      </div>

      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <span className={styles.mark}>L</span> Luna
        </div>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
          <li>
            <NavLink to="/Home" className={linkClass} onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/Product" className={linkClass} onClick={() => setMenuOpen(false)}>
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/Register" className={linkClass} onClick={() => setMenuOpen(false)}>
              Register
            </NavLink>
          </li>
          <li>
            <NavLink to="/Login" className={linkClass} onClick={() => setMenuOpen(false)}>
              Login
            </NavLink>
          </li>
        </ul>

        <div className={styles.actions}>
          <button className={styles.cart}>
            Bag <span key={items} className={`${styles.count} ${items ? styles.bump : ''}`}>{items}</span>
          </button>
          <button
            className={`${styles.burger} ${menuOpen ? styles.open : ''}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
            }}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}