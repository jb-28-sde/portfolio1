import React from "react";
import "./Project.css";
import Card from "../Card/Card";
import p1 from "../../assets/Amazon clone.png";
import p2 from "../../assets/seo lounge.png";
import p3 from "../../assets/todo app.png";
import p4 from "../../assets/parallax.png";
import p5 from "../../assets/e-commerce.png";
import p6 from "../../assets/rock paper scissor.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Project() {
  useGSAP(()=>{
     gsap.from("#para",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll:"body",
        scrub:2,
        start:"top 80%"
      }
    })
  })
  return (
    <div id="projects">
      <h1 id="para">My Projects</h1>
      <div className="slider">
        <a
          href="https://amazon-eta-gules.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card title="Amazon Clone" image={p1} />
        </a>

        <a
          href="https://jb-28-sde.github.io/newproject/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card title="SEO Lounge App" image={p2} />
        </a>

        <a
          href="https://jb-28-sde.github.io/todoapp/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card title="TODO App" image={p3} />
        </a>

        <a
          href="https://jb-28-sde.github.io/parallax/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card title="Parallax Website" image={p4} />
        </a>

        <a
          href="https://jb-28-sde.github.io/frontend/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card title="E-Commerce Website" image={p5} />
        </a>

        <a
          href="https://jb-28-sde.github.io/rock-papper-scissors-game/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card title="Rock Paper Scissor Game" image={p6} />
        </a>
      </div>
    </div>
  );
}
