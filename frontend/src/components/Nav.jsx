import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './Nav.css'

const Nav = () => {

  const navigate = useNavigate();   // ✅ must be inside component

  // ✅ DEFINE handleLogout BEFORE return
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };



  return (
    <>
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
    />
    <nav>
       {/* Profile Section */}
      <div className="profile-section">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png" 
          alt="Profile"
          className="profile-pic"
        />
        <p className="profile-name"></p>
      </div>
      <div className='home'>
        <div className='dash'><Link to={'/'}><i className="fa-solid fa-border-all"></i><p> Dashbord</p></Link></div>
        <div className='list'><Link to={'/tasklist'}><i className="fa-solid fa-clipboard-list"></i><p>Tasklist</p></Link></div>
        <div className='create'><Link to={'/createtask'}><i className="fa-regular fa-square-plus"></i><p>Createtask</p></Link></div>
        <div className='logout' onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i>
            <p>Logout</p>
        </div>
      </div>
      
        
    </nav>
  
    </>
  )
}

export default Nav
