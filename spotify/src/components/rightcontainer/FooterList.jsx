import React from 'react'
import FooterIcons from './FooterIcons'

function FooterList() {
  return (
    <div className='footerlist'>
        <div className="container">
       <ul className='list1'>
        <li id='list'>Company</li>
        <li>About</li>
        <li>Jobs</li>
        <li>For the record</li>
       </ul>
       <ul className='list1'>
        <li id='list' >Communities</li>
        <li>For Artists</li>
        <li>Developers</li>
        <li>Advertising</li>
        <li>Investors</li>
        <li>Vendors</li>
       </ul>
       <ul className='list1'>
        <li id='list'>Useful Links</li>
        <li>Support</li>
        <li>Free Mobile App</li>
       </ul>
       </div>
         <FooterIcons/>
    </div>
  )
}

export default FooterList