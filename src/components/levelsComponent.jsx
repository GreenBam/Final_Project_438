import './LevelsComponent.css'
import SpellAccord from "./SpellAccord.jsx";
//import { useState } from "react";

function LevelsComponent({level, spells, updateNotes, updateTags}){
    //console.warn("HEre's the level" + level);

    const visSpells = spells.filter((spell) => {
       // console.warn("HEre: " + spell.level + " " + level);
    if (spell.level == level) {
       // console.warn("True: ")
      return true;
    } else {
      return false;
    }
  });

    return (
        <div className='levelContent'>
            <div className="level">
                <h3> Level {level}</h3>
            </div>
            <div className='lisSpell'>
                {visSpells.map((spells) => <SpellAccord key={spells.id} name={spells.name} level={spells.level} castingTime={spells.castingTime} range={spells.range} components={spells.components} duration={spells.duration} description={spells.description} notes={spells.notes} tags={spells.tags} spellId={spells.id} updateNotes={updateNotes} updateTags={updateTags}/>)}
                
            </div>
        </div>
    );
}

export default LevelsComponent;