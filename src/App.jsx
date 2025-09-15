import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products,refproducts]=useState([])
  useEffect(function(){
    fetch('https://dummyjson.com/products')
    .then((res)=>(res.json()))
    .then((data)=>refproducts(data.products))
  },[])
  return (
    <div>

    <div className='cards'>
      {products.map((product)=>(
        <div key={product.id} className='card'>
          <img src={product.images[0]} />'
          <h3>{product.title}</h3>
          <p>{product.price}$</p>
          <button key={product.id}>Buy now</button>
        </div>
      ))}
    </div>
    </div>
  )
}

export default App