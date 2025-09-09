import React from 'react'
import './ProductCard.css';
function ProductCard() {
  return (
    <div className='carddi position-relative'>
      <img></img>
      <p className='text-center'>Harry potter and the deadly hollows</p>
      <p>-by john green</p>
      <p>Rs 200</p>
      <div className=" badge position-absolute top-0 left-0 border border-danger">
                  thriller
                </div>
      <div className=' favii position-absolute top-0'>
        <i class="bi bi-heart"></i>
      </div>
    </div>
    
  )
}

export default ProductCard