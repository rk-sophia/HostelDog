import React, { useState } from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
       <nav className="navbar">
          <a href="#hero"> <img src={logo} alt="Logo" className="logo-img" /> </a>
            <ul> 
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a href="#avaliacoes">Avaliações</a></li> 
              <li><a href="#contato">Contato</a></li> 
            </ul> 
        </nav>
      </div>
  );
}

export default App;
