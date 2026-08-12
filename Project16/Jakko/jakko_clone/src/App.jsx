// import React from 'react'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ProductSection from "./components/ProductSection"
import { menProducts, womenProducts } from "./data/Product"
import './App.css'


function App() {
  return (
    <div>
      <Navbar />
      <Hero />

      <ProductSection
        title="Shop Men"
        subtitle="Showing our latest arrival on this summer"
        products={menProducts}
      />

      <ProductSection
        title="Shop Women"
        subtitle="Showing our latest arrival on this summer"
        products={womenProducts}
      />
    </div>
  )
}

export default App