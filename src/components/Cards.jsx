import { useEffect, useState } from 'react';
import "../styles/Cards.css";

function Cards({pokemons, onClick}) {
    // console.log({pokemons});

    return (
        <>
            <div className="cards-container">
                {pokemons.map((pokemon) => (
                    <div className="card" key={pokemon.name} onClick={() => onClick(pokemon.name)}>
                        <img src={pokemon.image} alt={pokemon.name}/>
                        <h3>{pokemon.name}</h3>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Cards;