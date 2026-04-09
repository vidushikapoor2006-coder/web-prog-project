import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "../styles.css";

function Home() {
  const [name, setName] = useState("");

  // Helper to get cookie value by name
  function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i < ca.length; i++) {
      let c = ca[i].trim();
      if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
    }
    return "";
  }

  // Helper to set cookie
  function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    let expires = "expires="+ d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
  }

  useEffect(() => {
    let user = getCookie("username");

    if (user !== "") {
      setName(user);
    } else {
      let input = prompt("Enter your name:");
      if (input) {
        setCookie("username", input, 7);
        setName(input);
      }
    }
  }, []);

  function launchRocket() {
    const rocket = document.getElementById("rocket");
    if (rocket) {
      rocket.style.transition = "transform 2s ease-in-out";
      rocket.style.transform = "translate(500px, -500px) scale(1.5)";
    }
  }

  return (
    <div>
      <Navbar />
      
      <marquee>
        🌍 Word of the Day: ORBIT – The curved path of a planet around the Sun
      </marquee>

      <section className="box">
        <h2>Welcome, {name || "Explorer"}!</h2>
        <p>Learn about the Solar System, planets, Sun, and eclipses interactively.</p>
        
        <button onClick={launchRocket} style={{ cursor: "pointer" }}>
          Launch Rocket 🚀
        </button>

        <div style={{ marginTop: "30px" }}>
          <h3>Space Audio 1</h3>
          <audio controls><source src="space.mp3" type="audio/mpeg" /></audio>
          <h3>Space Audio 2</h3>
          <audio controls><source src="space1.mp3" type="audio/mpeg" /></audio>
          <h3>Space Audio 3</h3>
          <audio controls><source src="space2.mp3" type="audio/mpeg" /></audio>
        </div>
      </section>

      <section className="box">
        <h2>Video about space.</h2>
        <video width="100%" controls>
          <source src="video.mp4" type="video/mp4" />
        </video>
      </section>

      {/* The Rocket for animation */}
      <div id="rocket" style={{ display: "inline-block" }}>🚀</div>

      <footer>
        © 2026 Solar System Project
      </footer>
    </div>
  );
}

export default Home;