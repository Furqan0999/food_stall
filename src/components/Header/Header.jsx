import React from 'react'
import './Header.css'
import { assets} from '../../assets/assets'

const Header = () => {
    return (
        <div className='header'
        style={{ backgroundImage: `url(${assets.header_img})` }}>
            <div className="header-content">
                <h2>Order your favourite food here</h2>
                <p>Our food web application makes ordering delicious meals quick and easy.
Users can explore different dishes and order their favorite food anytime.
We provide fresh, tasty food with a simple and reliable experience.</p>
                <button>View Menu</button>
            </div>
        </div>
    )
}

export default Header
