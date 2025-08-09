import React from 'react'
import Navbar from './components/navbar/Navbar'
import "./index.css"
import Sidebar from './components/sidebar/Sidebar'
import Signup from './components/signupbar/Signup'
import RightHome from './components/rightcontainer/RightHome'

const App = () => {
  return (
    <div className='app'>
      <Navbar/>
      <div className='main_container'>
        <Sidebar/>
        <p id='mid_para'></p>
        <RightHome/>
      </div>
      <Signup/>
    </div>
  )
}

export default App
