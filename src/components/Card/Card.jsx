import React from "react";
import "./Card.css";

export default function Card({ title, image}) {
  return (
    <div className="card">
      <h1>{title}</h1>
      <div className="hovercard">
        <img src={image} alt="html image" />
      </div>
    </div>
  );
}
