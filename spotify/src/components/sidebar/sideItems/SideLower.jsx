import React from 'react'

const SideLower = () => {
  return (
    <div className="side_lower">
        <div className='side_lower_span'>
            <span>Legal</span>
            <span>Safety & PrivacyCenter</span>
            <span>Privacy Policy</span>
        </div>
        <div className='side_lower_midspan'>
            <span>About Ads</span>
            <span>Accessibility</span>
        </div>
        <span id='individual'>Cookies</span>
        <div className='side_lower_btn'>
            <button className='lower_btn'>
                <i className="fa-solid fa-globe"></i>
                English
            </button>
        </div>
    </div>
  )
}

export default SideLower
