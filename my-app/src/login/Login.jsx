import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import './Login.css';
function Login() {
    return (
    <div className='logii'>
    <Link to="/">   
    <button onClick={()=>sessionStorage.setItem('token',"mani")}>login</button>
    </Link>
    </div >
  )
}

export default Login;