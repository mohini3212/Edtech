
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false)

    const handleButtonToggle = () => {
        setShowMenu(!showMenu)
    }
    return (
        <>
            <section className="shadow-custom" >
                <div className="container">
                    <div className="navbar">
                         <NavLink to="/">
                        <div className="logo">
                           <img src="images/logo.png" alt="" />
                        </div>
</NavLink>
                        <nav className={showMenu ? "menu-mobile" : "menu-web"}>
                            <ul>
                                <NavLink to="/"> <li><a >HOME</a></li></NavLink>
                                 <NavLink to="/course"> <li><a >COURSES</a></li></NavLink>
                                  <NavLink to="/about"> <li><a >ABOUT US</a></li></NavLink>
                                  <NavLink to="/contact">  <li><a >CONTACT</a></li></NavLink>
       

                                <div className="contact-section ">
                                   
                                   <button className="btn">LOGIN</button>

                                </div>
                            </ul>
                        </nav>


                        <div className="ham-menu">
                            <button onClick={handleButtonToggle}>
                                <GiHamburgerMenu />
                            </button>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}