import React from 'react'
import "./Home.scss"
import Banner from '../components/Banner/Banner'

function Home() {
  return (
    <div>
      <nav className='navbar'>
        <div className='ex'>
            <h1>Exclusive</h1>
        </div>
        <div className='home'>
            <p>Home</p>
            <p>Contact</p>
            <p>About</p>
            <p>Sign Up</p>
        </div>
        <div className='in'>
            <input type="text" placeholder='What are you looking for?' />
            <img src="{search.png}" alt="" />
        </div>
        <div>
            <img src="{heart.png}" alt="" />
            <img src="" alt="" />
            <img src="" alt="" />
        </div>
      </nav>
      <Banner/>
    </div>
  )
}

export default Home
