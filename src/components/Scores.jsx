import { useEffect, useState } from 'react';


function Scores({getScore, clickedPokemons}) {
    return (
        <div className="scores-container">
            <h3 className="scores" id='high-score'>High Score: {getScore.maxScore}</h3>
            <h3 className="scores" id='current-score'>Current Score: {getScore.currScore}</h3>

        </div>
    )
}

export default Scores;