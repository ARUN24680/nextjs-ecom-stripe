import React from 'react'
import { getProducts } from '../../services/productService'
import ProductCard from '../../components/ProductCard'
// import ProductCard from '../../components/ProductCard'

const Product = async () => {
    const products = await getProducts(5);

    return (
        // <div
        //     className='my-4 mx-12 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
        // >

        <div className="m-4 flex flex-wrap gap-2">

            {products.data.map((item, index) => <ProductCard key={index + 1} item={item} index={index} />)}

        </div>
        // </div>
    )
}

export default Product