import React from 'react'
import ImgHome from '../images/Screenshot_26-9-2025_231041_routeegy.github.io.jpeg'
import style from './Home.module.css'
export default function Home() {
  return (

    <div className={ `${style.Home} text-white text-center mt-5`}>

  <img className='w-25 rounded-circle my-3' src= {ImgHome} alt="" />
    <h1 className='my-1 text-uppercase' >start Framework</h1>
  <br />
  <i className="fa-solid fa-star"></i>

<h6 className='mt-3 pb-4'>Graphic Artist - Web Designer - Illustrator</h6>
    </div>
  )
}


