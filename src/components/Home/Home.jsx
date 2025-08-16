import React from 'react'
import './Home.css'
import my from '../../assets/transparent-Photoroom.jpg'
import Typewriter from "typewriter-effect";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Home() {
  useGSAP(()=>{
    let tl1 = gsap.timeline()
  tl1.from(".line1",{
    y:80,
    duration:1,
    opacity:0
  })
    tl1.from(".line2",{
    y:80,
    duration:1,
    opacity:0
  })
    tl1.from(".line3",{
    y:80,
    duration:1,
    opacity:0
  })
  gsap.from(".righthome img",{
    x:200,
    duration:2,
    opacity:0
  })
  })
  return (
    <div id="home">
   <div className="lefthome">
   <div className="homedetails">
    <div className="line1"> I'M</div>
    <div className="line2">Jaibhim Bangrey</div>
    <div className="line3">   <Typewriter
        options={{
          strings: ["Full Stack Web Developer"],
          autoStart: true,
          loop: true,
          delay: 65,       
          deleteSpeed: 50,  
          pauseFor: 1500    
        }}
      /></div>
      <button>Hire Me</button>
   </div>
   </div>
    <div className="righthome">
      <img src={my} alt="my.image" />
    </div>
    </div>
  )
}
