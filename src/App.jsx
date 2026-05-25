import { useState, Fragment } from "react";
import CharacterCard from "./components/CharacterCard";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [pokemonClicked, setPokemonClicked] = useState([]);
  const [character, setCharacters] = useState([
    { name: "ditto" },
    { name: "pikachu" },
    { name: "bulbasaur" },
    { name: "charmander" },
    { name: "eevee" },
    { name: "snorlax" },
    { name: "mewtwo" },
    { name: "lucario" },
    { name: "dragonite" },
    { name: "mew" },
  ]);

  function checkPokemonList(name) {
    const result = pokemonClicked.some((pokemon) => pokemon.name === name);

    setCharacters(shuffleCharacters());
    result ? resetPokemonList() : addPokemonToList(name);
  }

  function addPokemonToList(name) {
    const pokemonNEW = { name: name };

    setScore(score + 1);
    setPokemonClicked([...pokemonClicked, pokemonNEW]);
  }

  function resetPokemonList() {
    if (score > bestScore) {
      setBestScore(score);
    }
    setPokemonClicked([]);
    setScore(0);
  }

  function shuffleCharacters() {
    const shuffled = [...character];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      // Plätze tauschen
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }

  return (
    <>
      <header>
        <div className="header-container">
          <h1 className="header-title">Daniel's Memory Game</h1>

          <div className="header-scoreboard">
            <p>Score: {score}</p>
            <p>Best Score: {bestScore}</p>
          </div>
        </div>
        <p className="instructions">
          Get points by clicking on a picture but not more than once! (max
          points 10)
        </p>
      </header>

      <div className="gameboard">
        {character.map((character) => (
          <Fragment key={character.name}>
            <CharacterCard
              name={character.name}
              onClick={checkPokemonList}
            ></CharacterCard>
          </Fragment>
        ))}
      </div>
    </>
  );
}

export default App;
