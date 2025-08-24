import React from 'react'
import { FaFacebook, FaGoogle, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";


export default function Contact() {
  return (
    <footer className='control-panel'>
      <div className='contact-left'>
        <h2>Get In Touch</h2>
        <div className='icons2'>
          <FaFacebook />
          <FaGoogle />
          <FaInstagram />
          <FaYoutube />
          <FaTwitter />
        </div>
        <p>Send your message and connect with me on social media!</p>
      </div>
      
      <div className='contact-right'>
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea rows="5" placeholder="Message" required />
          <button type="submit">Send</button>
        </form>
      </div>
    </footer>
  )
}
