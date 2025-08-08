import { useState } from 'react'

import './App.css'
import { ProductProvider } from './context/productContext/ProductContext'
import { Product } from './Components/Product/Product'
import { Shopping } from './App/Shopping app/Shopping'

function App() {

  return (
    <>
        <ProductProvider>
          <Product/>
          <Shopping/>
        </ProductProvider>
    </>
  )
}

export default App
