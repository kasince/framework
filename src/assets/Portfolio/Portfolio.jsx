import React from 'react'
import poert1 from '../images/poert1.png'
import poert2 from '../images/port2.png'
import poert3 from '../images/port3.png'
import style from './Portfolio.module.css'
export default function Portfolio() {
  return (

    <div className='pt-5 text-center'>
    <h1 className='py-5 text-center text-uppercase text-secondary '>portfolio component</h1>
      <i className="fa-solid fa-star text-secondary "></i>
    <div className="container">
      <div className="row">
        <div className={ `${style.hover} hover col-md-4`}>
      <div className="layer m-2">    <img className={ ` w-100  `} src={poert1} alt="" /></div>
        </div>
        <div className={ `${style.hover} hover col-md-4`}>
      <div className="layer m-2">    <img className='w-100' src={poert2} alt="" /></div>
        </div>
        <div className={ `${style.hover} hover col-md-4`}>
      <div className="layer m-2">    <img className='w-100' src={poert3} alt="" /></div>
        </div>
        <div className={ `${style.hover} hover col-md-4`}>
      <div className="layer m-2">    <img className='w-100' src={poert1} alt="" /></div>
        </div>
        <div className={ `${style.hover} hover col-md-4`}>
      <div className="layer m-2">    <img className='w-100' src={poert2} alt="" /></div>
        </div>
        <div className={ `${style.hover} hover col-md-4`}>
      <div className="layer m-2">    <img className='w-100' src={poert3} alt="" /></div>
        </div>
      </div>
    </div>
    </div>

  )
}
