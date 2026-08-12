// import React from 'react'
import {FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { useState } from 'react'



function ProductCard({badge, image, name, rating, price, oldPrice }) {
const [liked, setLiked] = useState(false)

  return (
    <div className='product-card'>
        {badge && <span className='badge'>{badge}</span>}

        <button
        className='wishlist-btn'
        onClick={() => setLiked(!liked)}
        >
            {liked ? <FaHeart color='red'/> : <FaRegHeart />}
        </button>

        <img src={image} alt={name} className='product-img' width='500' />

        <h4 className='product-name'>{name}</h4>

        <div className='rating'>
            {[...Array(5)].map((_, i) => (
                <FaStar key={i} color={i < rating ? "#f5a623" : "#ddd"} />
            ))}
        </div>

        <p className='price'>
            ${price}{" "}
            {oldPrice && <span className='old-price'>${oldPrice}</span>}
        </p>
    </div>
  )
}

export default ProductCard