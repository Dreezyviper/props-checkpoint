import React from "react";
import PlayersList from "./components/PlayersList";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div style={{ backgroundColor: "#e8f5e9", minHeight: "100vh", padding: "20px" }}>
      <h1 className="text-center mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
        ⚽ FIFA Player Cards
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;
