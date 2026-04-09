import React, { useEffect } from "react";
import Navbar from "./Navbar";
import "../styles.css";

function Planets() {
  useEffect(() => {
    // Star generation logic (React version)
    const createStars = () => {
      // Clear existing stars to prevent duplicates when navigating back and forth
      const existingStars = document.querySelectorAll(".star");
      existingStars.forEach(s => s.remove());

      for (let i = 0; i < 100; i++) {
        let star = document.createElement("div");
        star.className = "star";
        
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.animationDuration = (Math.random() * 2 + 1) + "s";

        document.body.appendChild(star);
      }
    };

    createStars();

    // Clean up stars when the user leaves the Planets page
    return () => {
      const stars = document.querySelectorAll(".star");
      stars.forEach(s => s.remove());
    };
  }, []);

  return (
    <div>
      <Navbar />

      <section className="box">
        <h2>About the Planets</h2>
        <p>
          The Solar System consists of eight planets orbiting the Sun, each with unique characteristics. 
          These planets formed from the same rotating cloud of gas and dust around 4.6 billion years ago. 
          Based on composition, they are classified into terrestrial planets and gas/ice giants.
        </p>

        <p>
          The four inner planets—<b>Mercury, Venus, Earth, and Mars</b>—are terrestrial planets with solid surfaces. 
          The outer planets—<b>Jupiter, Saturn, Uranus, and Neptune</b>—are gas or ice giants with spectacular 
          features like rings and extreme winds.
        </p>

        <h2>Planets Distance from Sun and Size</h2>
        <table className="planet-table">
          <thead>
            <tr>
              <th>Planet</th>
              <th>Distance (million km)</th>
              <th>Diameter (km)</th>
              <th>Moons</th>
              <th>Fun Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Mercury</td><td>57.9</td><td>4,879</td><td>0</td><td>Extreme temperature changes.</td></tr>
            <tr><td>Venus</td><td>108.2</td><td>12,104</td><td>0</td><td>Rotates backwards.</td></tr>
            <tr><td>Earth</td><td>149.6</td><td>12,742</td><td>1</td><td>Only known life-supporting planet.</td></tr>
            <tr><td>Mars</td><td>227.9</td><td>6,779</td><td>2</td><td>Home to Olympus Mons volcano.</td></tr>
            <tr><td>Jupiter</td><td>778.5</td><td>139,820</td><td>95+</td><td>Great Red Spot storm.</td></tr>
            <tr><td>Saturn</td><td>1,434</td><td>116,460</td><td>83+</td><td>Famous icy rings.</td></tr>
            <tr><td>Uranus</td><td>2,871</td><td>50,724</td><td>27</td><td>Rotates on its side.</td></tr>
            <tr><td>Neptune</td><td>4,495</td><td>49,244</td><td>14</td><td>Strongest winds in Solar System.</td></tr>
          </tbody>
        </table>

        <h2>Solar System Infographic</h2>
        <img 
          src="planets.jpeg" 
          alt="Solar System Infographic" 
          style={{ width: "100%", maxWidth: "800px", borderRadius: "10px", marginTop: "20px" }}
        />

        <h2>Did you know?</h2>
        <div className="trivia">
          <ul>
            <li>Jupiter’s moon Ganymede is bigger than Mercury.</li>
            <li>Saturn is so light it could float in water!</li>
            <li>A day on Venus is longer than its year.</li>
            <li>Neptune was discovered using math before a telescope.</li>
            <li>Mars dust storms can cover the entire planet for months.</li>
          </ul>
        </div>
      </section>

      <footer>
        © 2026 Solar System Project
      </footer>
    </div>
  );
}

export default Planets;