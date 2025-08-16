import React from 'react';
import './Contact.css';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Contact() {
   useGSAP(()=>{
    gsap.from("#contact h1",{
      y:-100,
      duration:1,
        opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#contact h1",
        scroll:"body",
        scrub:2,
        start:"top 50%"
      }

    })
   })
  return (
    <div id="contact">
      <h1 className="heading">
        <span>Get In Touch</span>
      </h1>

      <form
        action="https://formspree.io/f/mnnzrldo"
        method="POST"
        className="contact-form"
      >
        <input name="Username" type="text" placeholder="Enter Your Name" required />
        <input name="E-mail" type="email" placeholder="Enter Your Email" required />
        <textarea name="message" placeholder="Enter Your Message" rows="5"></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </div>
  );
}
