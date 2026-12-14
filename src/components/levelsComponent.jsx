import './levelsComponent.css'
//import { useState } from "react";

function levelsComponent(level){
    return (
        <div className="level">
            <h2>{level}</h2>
        </div>
    );
}

export default levelsComponent;