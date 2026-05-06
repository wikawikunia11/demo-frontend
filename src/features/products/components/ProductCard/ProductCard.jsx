import styles from './ProductCard.module.css'

function ProductCard({product, onAddToCart}){
    return (
        <div className={styles.card}>
            <div className={styles.info}>
                <h2>{product.name}</h2>
                <p className={styles.price}>{product.price} zł</p>
            </div>

            <button
                className={styles.button}
                onClick={() => onAddToCart(product)}
            >
                Add to cart
            </button>
        </div>
    )
}

export default ProductCard