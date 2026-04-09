import React, { useEffect } from "react";
import Navbar from "./Navbar";
import "../styles.css";

function Eclipse() {
  useEffect(() => {
    // Star generation logic (React version)
    const createStars = () => {
      // Clear existing stars if any (to avoid duplicates on re-render)
      const existingStars = document.querySelectorAll(".star");
      existingStars.forEach(s => s.remove());

      for (let i = 0; i < 100; i++) {
        let star = document.createElement("div");
        star.className = "star";
        
        // Random positioning
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";
        
        // Randomize twinkle speed for a better effect
        star.style.animationDuration = (Math.random() * 3 + 1) + "s";

        document.body.appendChild(star);
      }
    };

    createStars();

    // Cleanup stars when leaving the page
    return () => {
      const stars = document.querySelectorAll(".star");
      stars.forEach(s => s.remove());
    };
  }, []);

  return (
    <div>
      <Navbar />

      <section className="box">
        <h2>About Eclipses</h2>
        <p>
          An eclipse is a natural event that occurs when one celestial body moves into the shadow of another. 
          In our Solar System, eclipses usually happen when the Sun, Earth, and Moon come into a straight line. 
          Depending on their positions, the light from the Sun may be partially or completely blocked, creating 
          different types of eclipses.
        </p>
        <p>
          There are mainly two types of eclipses: solar eclipse and lunar eclipse. A solar eclipse occurs when 
          the Moon comes between the Sun and the Earth, blocking sunlight either fully or partially. A lunar 
          eclipse happens when the Earth comes between the Sun and the Moon, causing Earth’s shadow to fall on 
          the Moon.
        </p>
        <img 
          src="eclipse.jpg" 
          alt="Eclipse Image" 
          style={{ width: "100%", maxWidth: "600px", borderRadius: "10px" }} 
        />
      </section>

      <section className="box">
        <h2>Types of Eclipses</h2>
        <p>There are different types of eclipses depending on how the Sun, Earth, and Moon align with each other.</p>
        <ul>
          <li><b>Total Solar Eclipse</b> – The Moon completely blocks the Sun.</li>
          <li><b>Partial Solar Eclipse</b> – Only a portion of the Sun is covered.</li>
          <li><b>Annular Solar Eclipse</b> – The Moon covers the center of the Sun leaving a bright ring.</li>
          <li><b>Total Lunar Eclipse</b> – The entire Moon passes through Earth’s shadow.</li>
          <li><b>Partial Lunar Eclipse</b> – Only part of the Moon enters Earth’s shadow.</li>
        </ul>
      </section>

      <section className="box">
        <h2>Solar Eclipse vs Lunar Eclipse</h2>
        <table className="planet-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Solar Eclipse</th>
              <th>Lunar Eclipse</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Occurs When</td>
              <td>Moon blocks the Sun</td>
              <td>Earth blocks sunlight reaching the Moon</td>
            </tr>
            <tr>
              <td>Moon Phase</td>
              <td>New Moon</td>
              <td>Full Moon</td>
            </tr>
            <tr>
              <td>Visibility</td>
              <td>Visible only from specific regions</td>
              <td>Visible from large areas of Earth</td>
            </tr>
            <tr>
              <td>Safety</td>
              <td>Eye protection required</td>
              <td>Safe to view with naked eyes</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="box">
        <h2>Interesting Eclipse Facts</h2>
        <ul>
          <li>A total solar eclipse can last for only a few minutes.</li>
          <li>The Moon can appear red during a lunar eclipse.</li>
          <li>Solar eclipses happen somewhere on Earth every 18 months.</li>
          <li>The Moon’s shadow can move across Earth at more than 1,600 km/h.</li>
          <li>Ancient civilizations often considered eclipses to be powerful cosmic events.</li>
        </ul>
      </section>

      <footer>
        © 2026 Solar System Project
      </footer>
    </div>
  );
}

export default Eclipse;