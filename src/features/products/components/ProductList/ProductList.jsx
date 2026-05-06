import {useState, useEffect} from 'react'
import {getProducts} from '../../api/productsApi'
import ProductCard from '../ProductCard/ProductCard'
import styles from './ProductList.module.css'

function ProductList({onAddToCart}){
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect( () => {
        getProducts()
            .then( data => {
                setProducts(data)
                setLoading(false)
            })
            .catch( err =>{
                setError('Product loading failed')
                setLoading(false)
            })
    }, [])

    if(loading){
        return <p>Loading products...</p>
    }

    if(error){
        return <p>{error}</p>
    }

    return (
        <div className={styles.list}>
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                />
            )
            )}
        </div>
    )
}

export default ProductList