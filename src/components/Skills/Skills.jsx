import React, { useEffect } from "react";
import "./Skills.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Skill = () => {
  const frontend = [
    { name: "HTML", percent: 90 },
    { name: "CSS", percent: 85 },
    { name: "Bootstrap", percent: 60 },
    { name: "JavaScript", percent: 65 },
    { name: "ReactJS", percent: 80 },
  ];

  const backend = [
    { name: "NodeJS", percent: 70 },
    { name: "ExpressJS", percent: 65 },
    { name: "MongoDB", percent: 60 },
  ];

  const tools = [{ name: "GitHub", percent: 75 }];

  const renderSkill = (skill) => (
    <div className="skill" key={skill.name}>
      <div className="skill-info">
        <span>{skill.name}</span>
        <span>{skill.percent}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress" data-width={skill.percent}></div>
      </div>
    </div>
  );

  useEffect(() => {
    gsap.utils.toArray(".progress").forEach((bar) => {
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: bar.getAttribute("data-width") + "%",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 100%",
            toggleActions: "restart none none none" 
          }
        }
      );
    });
  }, [])

  return (
    <div id="skills">
      <h2>My Skills</h2>
      <div className="skills-container">
        <div className="left">
          <h3>Frontend Skills</h3>
          {frontend.map(renderSkill)}
        </div>
        <div className="right">
          <h3>Backend Skills</h3>
          {backend.map(renderSkill)}
          <h3>Tools</h3>
          {tools.map(renderSkill)}
        </div>
      </div>
    </div>
  );
};

export default Skill;
