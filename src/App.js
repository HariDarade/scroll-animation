// src/App.js
import './App.css';
import ParallaxImage from './ParallaxImage';
import ringsImage from './assets/rings-xxl.webp'; // Import the image

function App() {
  return (
    <div className="App">
      {/* Our Parallax Component */}
      <ParallaxImage
        src={ringsImage}
        speed={0.4} // Play with this value! (0.1 is slow, 1 is fast)
        style={{
          width: '38%', // Set the size
          left: '0',    // Position on the left
          bottom: '-150px', // Start it slightly off-screen at the bottom
        }}
      />

      {/* Some content to create a scrollable page */}
      <section className="hero-section">
        <h1>Parallax Scroll Effect</h1>
        <p>Scroll down to see the magic</p>
      </section>

      <section className="content-section">
        <h2>Keep Scrolling!</h2>
        <p>
          The more you scroll, the more the background image will move. The
          component we built is reusable, so you could add multiple parallax
          elements with different images and speeds.
        </p>
      </section>
    </div>
  );
}

export default App;