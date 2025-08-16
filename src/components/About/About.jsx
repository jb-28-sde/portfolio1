import React from "react";
import "./About.css";
import Card from "../Card/Card";
import dev from "../../assets/html css js.png";
import dev2 from "../../assets/bootstrap.png";
import dev3 from "../../assets/reactjs.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger)

export default function About() {
  useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroll:"body",
        scrub:2,
        start:"top 60%"
      }
    })
      gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".line",
        scroll:"body",
        scrub:2,
        start:"top 30%"
      }
    })
     gsap.from(".aboutdetails h1",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails h1",
        scroll:"body",
        scrub:2,
        start:"top 30%"
      }
    })
    gsap.from(".aboutdetails ul",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails ul",
        scroll:"body",
        scrub:2,
        start:"top 30%"
      }
    })
     gsap.from(".rightabout",{
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".rightabout",
        scroll:"body",
        scrub:2,
        start:"top 30%"
      }
    })
  })
  return (
    
    <div id="about">
      <h2 className="abouthead">About Me</h2>
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal info</h1>
            <ul>
              <li>
                <span>Name</span>: Jaibhim Bangrey
              </li>
              <li>
                <span>Age</span>: 32
              </li>
              <li>
                <span>Gender</span>: Male
              </li>
              <li>
                <span>Language</span>: English,Hindi,Marathi
              </li>
            </ul>
          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>Master</span>: MBA
              </li>
              <li>
                <span>Branch</span>: Specialization in Operations & Marketing
              </li>
              <li>
                <span>Degree</span>: B.Com
              </li>
              <li>
                <span>Branch</span>: Specialization in Accounting
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>HTML 5</li>
              <li>CSS 3</li>
              <li>Javascript</li>
              <li>Bootstrap</li>
              <li>React js</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="HTML JS CSS " image={dev} />
        <Card title="BOOTSTRAP " image={dev2} />
        <Card title="REACT JS " image={dev3} />
      </div>
    </div>
  );
}
