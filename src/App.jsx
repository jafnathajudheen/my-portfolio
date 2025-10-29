import React from "react";
import Card from "./components/Card";
import "./styles.css";

export default function App() {
  return (
    <div>
      <header>
        <h1>Jafna</h1>
        <p>Front-End Developer | Tech Enthusiast | Lifelong Learner</p>
      </header>

      <main className="cards">
        <Card
          title="Coding & Web Development"
          description="I love building interactive and visually appealing web applications using React, JavaScript, and modern front-end tools."
          image="/images/coding.jpg"
        />

        <Card
          title="Travel & Nature"
          description="Exploring nature-rich places inspires me. Traveling helps me stay creative, relaxed, and connected with the world."
          image="/images/travel.jpg"
        />

        <Card
          title="Reading & Learning"
          description="I enjoy reading tech blogs, articles, and self-improvement books. Continuous learning keeps me motivated and growing."
          image="/images/reading.jpg"
        />

        <Card
          title="Fitness & Wellness"
          description="Staying active through walking and light workouts helps me maintain focus, balance, and a positive mindset."
          image="/images/fitness.jpg"
        />
      </main>
    </div>
  );
}