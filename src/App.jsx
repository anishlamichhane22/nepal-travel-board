// App.jsx — the root component of the app.

import "./App.css";
import DestinationCard from "./components/DestinationCard";
import destinations from "./data/destinations";

function App() {
  return (
    <div className="app">
      {/* Themed header banner describing the board. */}
      <header className="app-header">
        <h1>🏔️ Nepal Community Travel Board</h1>
        <p>Discover 12 community-loved destinations across Nepal, with travel tips and links on every card.</p>
      </header>

      {/* The board: map each destination in the data array to a card.
          React needs a unique "key" for each item in a list. */}
      <main className="board">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.name}
            name={destination.name}
            region={destination.region}
            emoji={destination.emoji}
            gradient={destination.gradient}
            image={destination.image}
            description={destination.description}
            url={destination.url}
          />
        ))}
      </main>

      <footer className="app-footer">
        <p>{destinations.length} destinations · Built with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
