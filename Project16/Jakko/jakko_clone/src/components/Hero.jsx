// import React from 'react'

function Hero() {
  return (
    <div>
        <section className='hero'>
            <div className='hero-images'>
                <img 
                src='/nathan-dumlao-nA.jpg' 
                alt='Chef Pouring Drink'
                width='500'
                className='hero-img'
                />
                <img 
                src='/nathan-dumlao-qw.jpg' 
                alt='4 People Standing Facing Each Other'
                width='500'
                className='hero-img'
                />
            </div>

            <div className='hero-overlay'>
                <p className='hero-tagline'>Casual Clothing Brand</p>
                <h1 className='hero-title'>
                    LET'S EXPLORE <br /> UNIQUE CLOTHES
                </h1>
                <div className='hero-buttons'>
                    <button className='btn btn-dark'>Shop Men</button>
                    <button className='btn btn-light'>Shop Women</button>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Hero