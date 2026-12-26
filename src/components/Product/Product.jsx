import styles from './Product.module.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Products() {
  let [products, setProducts] = useState([]);

  async function getData() {
    try {
      let response = await axios.get(
        'https://ecommerce.routemisr.com/api/v1/products'
      );
      setProducts(response.data.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <section className={styles.page}>
      <div className={styles.wrap}>
        <div className={styles.grid}>
          {products.map((product) => (
            <article key={product._id} className={styles.card}>
              <div className={styles.imgBox}>
                <img src={product.imageCover} alt={product.title} />
                {product.priceAfterDiscount && (
                  <span className={styles.badge}>SALE</span>
                )}
                <button
                  type="button"
                  className={styles.heart}
                  aria-label="Add to wishlist"
                >
                  <i className="fa-regular fa-heart"></i>
                </button>
              </div>

              <div className={styles.info}>
                <div className={styles.meta}>
                  <span>{product.category?.name}</span>
                  <span className={styles.rating}>
                    <i className="fa-solid fa-star"></i> {product.ratingsAverage}
                  </span>
                </div>

                <h3 className={styles.name}>
                  {product.title.split(' ').slice(0, 3).join(' ')}
                </h3>

                <div className={styles.priceRow}>
                  <span className={styles.price}>
                    {product.priceAfterDiscount ?? product.price} EGP
                  </span>
                  {product.priceAfterDiscount && (
                    <span className={styles.old}>{product.price} EGP</span>
                  )}
                </div>

                <button type="button" className={styles.add}>
                  ADD TO BAG
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}