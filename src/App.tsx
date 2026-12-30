import React from 'react';
import logo from './lllogo.svg';
import Person from './components/Person/Person';
import './App.css';

/**
 * Wurzelkomponente der Anwendung. Zeigt die Startseite mit Logo und einer Person mit Beispieldaten.
 */
const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Person
          uid="1"
          name="Mustermann"
          vorname="Max"
          strasse="Musterstraße 1"
          plz="01067"
          stadt="Dresden"
          telefon="+49 351 0000000"
          email="max@example.com"
          internet="https://example.com"
        />
      </header>
    </div>
  );
};

export default App;
