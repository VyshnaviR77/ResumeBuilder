import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <div className='d-flex align-items-center justify-content-center text-light' style={{ height: "400px", backgroundColor: "purple" }}>
      <div className='text-center'>
        <h1>Contact us</h1>
        <h5><MdEmail />resumebulder@gmail.com</h5>
        <h5><FaPhoneAlt />9994545584</h5>
        <h5>Connect with us</h5>
        <div className='d-flex align-items-center justify-content-center mt-3 fs-4'>
          <h3><FaWhatsapp className='me-3' /></h3>
          <FaSquareInstagram className='me-3' />
          <FaLinkedin className='me-3' />

        </div>
        <p className='mt-3'>Designed and Build with ❤️ using react</p>
      </div>

    </div>
  )
}

export default Footer
