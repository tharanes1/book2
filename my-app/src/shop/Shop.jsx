import React from 'react'
import './Shop.css';
// import Feat from '../Feat.jsx';
import Feat from '../feater/Feater.jsx';
import ProductCard from '../productCard/ProductCard.jsx';
function Shop() {
  return (
    <div className='d-flex shopii'>
      <div className='feat w-25 border '><Feat/></div>
      <div className='prodd w-75'>
      </div>
    </div>
  )
}

export default Shop