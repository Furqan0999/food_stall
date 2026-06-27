import React from 'react'
import './AppDownload.css'
import {assets} from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className ="app-download" id='app-download'>
        <p>For Better Experience Download<br />Food Stall</p>
        <div className="app-download-platforms">
            <img src={assets.play_store} alt="Apple Store" />
            <img src={assets.app_store} alt="Google Play" />
        </div>
    </div>
  )
}

export default AppDownload
