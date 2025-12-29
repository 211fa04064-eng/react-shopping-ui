import React from 'react'

const Header = () => {
  return (
    <div className='headersection'>
        <div className='left'>
            <div className='title'>
                
                <h2>ShopEasy</h2>
            </div>
        </div>
        <div className='center'>
                <ul>
                    <li>men</li>
                    <li>women</li>
                    <li>children</li>
                    <li>beauty</li>
                </ul>
        </div>
        <div className="search">
            <input type="text" placeholder="Search products..." />
        </div>
        <div className='right'>
            <div className='singin'>
                singin / signup
            </div>
        </div>
            <div className='cart'>
                Cart
            </div>
    </div>
    )
}

export default Header