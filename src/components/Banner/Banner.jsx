import React from 'react'
import "./Banner.scss"

function Banner() {
  return (
    <div className='banner container'>
      <div className='sidebar'>
        <ul>
            <li>Woman’s Fashion</li>
            <li>Men’s Fashion</li>
        </ul>
      </div>
      <div className='carousel'></div>
    </div>
  )
}

export default Banner
