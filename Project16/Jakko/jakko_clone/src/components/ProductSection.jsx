// import React from 'react'
import ProductCard from "./ProductCard"



function ProductSection({ title, subtitle, products }) {
  return (
    <section className='product-section'>
        <div className='section-header'>
            <div>
                <h3>{title}</h3>
                <p className='section-subtitle'>{subtitle}</p>
            </div>
        </div>

        <div className='product-grid'>
            {products.map((product) => (
                <ProductCard key={product.id} {...product} />
            ))}
        </div>
    </section>
  )
}

export default ProductSection