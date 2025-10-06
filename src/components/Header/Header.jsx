import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>
          Discover a diverse menu filled with a delectable selection of dishes, each crafted with the finest ingredients and perfected through culinary expertise.
          From savory classics to innovative creations, every bite is designed to delight your taste buds and elevate your dining experience.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  )
}

export default Header
