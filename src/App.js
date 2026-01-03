import React from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import { Card } from "react-bootstrap";

import "./App.css"; 
import Description from "./Description";
import Image from "./Image";
import Name from "./Name";
import Price from "./Price";

function App() {
  const firstName = "Imen";

  return (
    <div className="app-container">
      <Card className="product-card">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="greeting">
        {firstName ? (
          <>
            <h2>👋 Hello, {firstName} !</h2>
            <p>Bienvenue dans mon application React 🚀</p>
            <img
              src="https://via.placeholder.com/120"
              alt="profile"
              className="profile-img"
            />
          </>
        ) : (
          <h2>👋 Hello, there !</h2>
        )}
      </div>
    </div>
  );
}

export default App;
