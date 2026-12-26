import styles from './Home.module.css';

function Home({ onAdd }) {
  return (
    <main className={styles.hero}>
      <p className={styles.tag}>NEW COLLECTION</p>
      <h1 className={styles.title}>Shop with . <em>confidence.</em></h1>
      <p className={styles.subtitle}>Fashion, tech and more, all in one place.</p>
      <button className={styles.shop} onClick={onAdd}>
       SHOP NOW
      </button>
    </main>
  );
}
export default Home
