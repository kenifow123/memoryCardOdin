import { useState, useEffect } from 'react'
import { fetchData } from './fetchData.js'

const url = 'https://pokeapi.co/api/v2/pokemon/'

async function Api(getState, setState) {
    let newPokemons = [];
    for (let i = 0; i < 10; i++) {
        let randomId = Math.floor(Math.random() * 151) + 1;
        while (newPokemons.some(pokemon => pokemon.pokemonId === randomId)) {
            randomId = Math.floor(Math.random() * 151) + 1;
            console.log('rerolled');
        }

        const data = await fetchData(url + randomId);
        // console.log(data.sprites.front_default);
        // console.log(data.name);

        newPokemons.push({name : data.name, image : data.sprites.front_default, pokemonId : randomId});
    }
    setState(newPokemons);

    return getState;
}

export { Api };