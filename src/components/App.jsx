import { useState, useEffect } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import '../styles/App.css'
import { Api } from './Api.js'
import {fetchData} from "./fetchData.js";
import Cards from "./Cards.jsx"
import Scores from "./Scores.jsx"


function App() {
    let ignore = false;
    const [pokemons, setPokemons] = useState([]);
    const [scores, setScore] = useState({currScore : 0, maxScore : 0});
    const [clickedPokemons, setClickedPokemons] = useState([]);

    function shuffleArray() {
        setPokemons(prevPokemons => {
            const shuffled = [...prevPokemons];

            for (let i = shuffled.length - 1; i > 0; i--) {
                const randomIndex = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[randomIndex]] =
                    [shuffled[randomIndex], shuffled[i]];
            }

            return shuffled;
        });
    }

    function handleClick(name) {
        if (clickedPokemons.includes(name)) {
            setScore(prev => ({...prev, currScore: 0}));
            setClickedPokemons([]);
        } else {
            setScore(prev => ({...prev, currScore : prev.currScore + 1, maxScore : prev.currScore + 1 > prev.maxScore ? prev.currScore + 1 : prev.maxScore}));
            setClickedPokemons(prevClicked => {
                return [...prevClicked, name];
            })
        }

        shuffleArray();

    }

    useEffect( () => {
        if (!ignore) {
            Api(pokemons, setPokemons);
        }

        return () => {
            ignore = true;
        };
    }, []);
        // console.log(pokemons);
        // console.log(Object.keys(pokemons).length);

    return (
        <div className="App">
            <h1>Pokemon Memory Cards</h1>
            <Cards pokemons={pokemons} onClick={handleClick}/>
            <Scores getScore={scores} clickedPokemons={clickedPokemons} />
        </div>
    )
}

export default App
