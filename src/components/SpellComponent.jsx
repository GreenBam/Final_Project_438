import './SpellComponent.css'
import { useState } from "react";

function SpellComponent({name, level, castingTime, range, components, duration, description, notes, tags, spellId, updateNotes, updateTags}){
    const [editingNotes, setNotes] = useState(false);
    const [inputNotes, userNotes] = useState(notes);

    const [editingTags, setTags] = useState(false);
    const [inputTags, userTags] = useState(tags);
    const [tagArr, setTagArr] = useState([]);

    function editNotes(e){
        userNotes(e.target.value)
    }

    function editTags(e){
        var uTags = e.target.value.split(',');
        setTagArr(uTags);
        console.warn("In comp: " + tagArr);
        console.warn(uTags);
        console.warn(tagArr);
        userTags(e.target.value)
    }

//<input type="text" onChange={inputChanged}/>
//  <h1>{title}</h1>
    return (
        <div className="spell">
            <h2 className='name'>{name}</h2>
            <h4>Level: {level}</h4>
            <h4>Casting Time: {castingTime}</h4>
            <h4>Range: {range}</h4>
            <h4>Components: {components}</h4>
            <h4>Duration: {duration}</h4>
            <h4>Description: {description}</h4>
            <div className="spellTitle" onDoubleClick={() => {setNotes(true)}}>
                {editingNotes ? <textarea type="text" value={inputNotes} autoFocus onBlur={() => {setNotes(false), updateNotes(inputNotes, tagArr, spellId)}} onChange={editNotes}/> : <h4>Notes: {inputNotes}</h4> }
            </div> 
            <div className="spellTags" onDoubleClick={() => {setTags(true)}}>
                {editingTags ? <input type="text" value={inputTags} autoFocus onBlur={() => {setTags(false), updateTags(inputNotes, tagArr, spellId)}} onChange={editTags}/> : <p>Tags: {inputTags}</p> }
            </div>
        </div>
    );
}

export default SpellComponent;