import { useState, useEffect } from "react";
import "../styles/CharacterCard.css";

function CharacterCard({ name, onClick }) {
  const [pokemonImage, setPokemonImage] = useState("");

  //const pokemonImage =
  //  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg";

  useEffect(() => {
    async function startFetching() {
      const imageURL = await getPokemonImage(name);

      setPokemonImage(imageURL);
    }

    startFetching();
  }, []);

  if (pokemonImage === undefined) {
    return (
      <div className="character-card loading">
        <div>
          <div className="spinner"></div>
        </div>
        <p>Lade {name}...</p>
      </div>
    );
  }

  return (
    <div
      className="character-card"
      onClick={() => {
        onClick(name);
      }}
    >
      <div className="pokemon-image-container">
        <img src={pokemonImage} alt={"Pokemon Image of " + name} />
      </div>
      <p className="pokemon-name">{name}</p>
    </div>
  );
}

async function getPokemonImage(name) {
  try {
    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    const response = await fetch(url);
    const data = await response.json();

    const Image = data.sprites.other.dream_world.front_default;

    return Image;
  } catch (error) {
    console.log("SOMETHING HAPPENED:" + error);
  }
}

export default CharacterCard;
