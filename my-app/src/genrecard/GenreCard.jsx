import React from 'react'
import './GenreCard.css';
export default function GenreCard({name}) {
  return (
    <div className='card'>
        <p>{name}</p>
    </div>
  )
}
