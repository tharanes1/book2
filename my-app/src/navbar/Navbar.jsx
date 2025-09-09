import React, { use, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css';
import { useState } from 'react';

function Navbar() {
  const [stat,setStat]=useState(true);
  const location = useLocation();
  useEffect(()=>{

  },[stat]);
  return (
    <div className='nav '>
      <Link to="/">
        <h2 className="top-bar-brand-name mt-3 ms-4">Bookztron</h2>
      </Link>
      {
        location.pathname === "/shop" &&
        <div className='input'>
          <input
            className='search  form-control'
            placeholder='search items'
          />
        </div>
      }
      <div className='log ms-auto'>
        {
          (sessionStorage.getItem('token') !== null) ?
            (
              <button className='btn btn-success' onClick={()=>{
                sessionStorage.removeItem('token');
                setStat(false);
              }}>log out</button>
            )
            :
            (
              <Link to={"/login"}>
              <button className='btn btn-warning'>log in</button>
              </Link>
            )
        }
        <Link to="/shop">
        <button className='icon btn btn-warning'>
        <i class="bi bi-shop-window"></i>
        </button>
        </Link>
      </div>
      <Link>
      <button className='icon1 btn btn-warning'><i class="bi bi-suit-heart"></i></button>
      </Link>
      <Link>
      <button className='icon1 btn btn-warning'><i class="bi bi-cart"></i></button>
      </Link>
      <Link>
      <button className='icon1 btn btn-warning me-3'><i class="bi bi-handbag-fill"></i></button>
      </Link>

    </div>
  )
}

export default Navbar