import { FaFacebookF } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
export const Footer = () => {
  return (

    <>
     <>
  {/*-------- FOOTER SECTION  --------*/}
  <footer className="footer margin-top">
    <div className="container">
      <div className="row justify-content-between align-items-start footer-links">
        {/* Logo + Social */}
        <div className="col-md-6 mb-4 pe-4">
          <div className="logo"> <i className="fa-solid fa-lightbulb"></i> <h1>Think<span>Plus</span></h1> </div>
          <p>Thinkplus Education, an initiative by IIM grads started in the year 2022 to help students prepare for alternate career opportunities. It is focused on building a platform for students to learn and build personalities and profiles.</p>
          <div className="footer-icon d-flex">
            <FaFacebookF />
            <AiFillInstagram />
            <FaLinkedinIn />
            <FaYoutube />
          </div>
        </div>
        {/* Company */}
        <div className="col-md-2 mb-4">
          <h5>Company</h5>
          <ul>
            <li>Privacy Policy</li>
            <li>Cookies Notice</li>
            <li>Security</li>
            <li>Terms &amp; Conditions</li>
          </ul>
        </div>
        {/* Quick Links */}
        <div className="col-md-2 mb-4">
          <h5>Quick Links</h5>
          <ul>
            <li>What We Do</li>
            <li>About Us</li>
            <li>Why Join Us</li>
            <li>Contact Us</li>
          </ul>
        </div>
        {/* Contact */}
        <div className="col-md-2 mb-4">
          <h5>Contact</h5>
          <div className="contact-info mb-3">
           <FaLocationDot />
            <h6> ThinkPlus Education, India</h6>
          </div>
          <div className="contact-info">
            <FaPhoneAlt />
            <h6>
              +91 9581400055
            
            </h6>
          </div>
          <div className="contact-info mb-3">
            <MdEmail />
            <h6>info@thinkpluse <br />ducation.com</h6>
          </div>
        </div>
      </div>
      <div className="custom-border mt-4">
        <p>© All Copyright 2024 Think Plus Education. All rights reserved. Design and Developed by Colourmoon.</p>
      </div>
    </div>
  </footer>
</>

    </>



  )
}