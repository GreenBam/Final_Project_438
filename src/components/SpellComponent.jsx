import './SpellComponent.css'
import { useState } from "react";

function SpellComponent({name, castingTime, range, components, duration, description, notes, tags, spellId, updateSpells}){
    const [editingNotes, setNotes] = useState(false);
    const [inputNotes, userNotes] = useState(notes);

    const [editingTags, setTags] = useState(false);
    const [inputTags, userTags] = useState(tags);

   /* function changeTitle() {
        setTitle(true);
    } */

    function editNotes(e){
        userNotes(e.target.value)
    }

    function editTags(e){
        userTags(e.target.value)
    }

//<input type="text" onChange={inputChanged}/>
//  <h1>{title}</h1>
    return (
        <div className="spell">
            <h4>Name: {name}</h4>
            <h4>Casting Time: {castingTime}</h4>
            <h4>Range: {range}</h4>
            <h4>Components: {components}</h4>
            <h4>Duration: {duration}</h4>
            <h4>Description: {description}</h4>
            <div className="spellTitle" onDoubleClick={() => {setNotes(true)}}>
                {editingNotes ? <input type="text" value={inputTitle} autoFocus onBlur={() => {setNotes(false), updateSpells(inputNotes, inputTags, spellId)}} onChange={editNotes}/> : <h4>Notes: {inputNotes}</h4> }
            </div> 
            <div className="spellTags" onDoubleClick={() => {setTags(true)}}>
                {editingTags ? <textarea type="text" value={inputTags} autoFocus onBlur={() => {setTags(false), updateSpells(inputTitle, inputTags, createdAt, spellId)}} onChange={editTags}/> : <p>Tags: {inputTags}</p> }
            </div>
        </div>
    );
}

export default SpellComponent;