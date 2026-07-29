import "./App.css";
import Chat from "./components/Chat";

function App() {
  return (
    <div className="app">
      <div className="overlay">
        <nav className="navbar">
          <h2>🏨 StayEase AI</h2>
          <button>Book Now</button>
        </nav>

        <div className="hero">
          <div className="hero-text">
            <h1>Find Your Perfect Stay</h1>
            <p>
              Book luxury hotels effortlessly with the help of our AI Assistant.
            </p>

            <div className="stats">
              <div>
                <h3>⭐ 4.9</h3>
                <span>Rating</span>
              </div>

              <div>
                <h3>🏨 5000+</h3>
                <span>Hotels</span>
              </div>

              <div>
                <h3>🌍 120</h3>
                <span>Cities</span>
              </div>
            </div>
          </div>

          <Chat />
        </div>
      </div>
    </div>
  );
}

export default App;