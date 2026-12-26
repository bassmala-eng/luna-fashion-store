import styles from "./Footer.module.css";

 function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.mark}>L</span>
            <span className={styles.name}>LUNA</span>
          </div>
          <p>
            Elegant boots crafted to move with you. Designed for women who
            wear their confidence every single day.
          </p>
        </div>

        <div className={styles.col}>
          <h4>Explore</h4>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/register">Register</a>
          <a href="/login">Login</a>
        </div>

        <div className={styles.col}>
          <h4>Customer Care</h4>
          <a href="#">Shipping &amp; Returns</a>
          <a href="#">Size Guide</a>
          <a href="#">FAQ</a>
        </div>

        <div className={styles.col}>
          <h4>Contact</h4>
          <a href="mailto:hello@luna.com">hello@luna.com</a>
          <a href="tel:+201000000000">+20 100 000 0000</a>
          <span>Tanta, Egypt</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 Luna. All rights reserved.</p>

        <div className={styles.social}>
          <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
          <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
          <a href="#" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
        </div>
      </div>
    </footer>
  );
}
export default Footer