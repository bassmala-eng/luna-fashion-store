import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <section className={styles.wrapper}>
      <span className={styles.eyebrow}>PAGE NOT FOUND</span>

      <h1 className={styles.code}>
        4<span className={styles.zero}>0</span>4
      </h1>

      <h2 className={styles.title}>
        Looks like you <em>wandered off</em> the path.
      </h2>

      <p className={styles.text}>
        The page you are looking for doesn't exist or has been moved.
        Let's get you back to something beautiful.
      </p>

      <div className={styles.actions}>
        <Link to="/home" className={styles.primary}>BACK TO HOME</Link>
        <Link to="/products" className={styles.secondary}>BROWSE PRODUCTS</Link>
      </div>
    </section>
  );
}