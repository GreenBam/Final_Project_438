import './SpellAccord.css'
import { useState } from "react";

function SpellComponent({name, level, castingTime, range, duration, description, notes, tags, spellId, updateNotes, updateTags}){
    const [editingNotes, setNotes] = useState(false);
    const [inputNotes, userNotes] = useState(notes);

    const [editingTags, setTags] = useState(false);
    const [inputTags, userTags] = useState(tags);
    const [tagArr, setTagArr] = useState([]);

    const [active, SetActive] = useState(false);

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

    return (
        <div className='accord-item'>
            <div className='accordTitle' onClick={() => SetActive(!active)}>
                <div className='name'>{name}</div>
                <div className='category'>{active ? "-" : "+"}</div>
            </div>{active &&
        <div className="spellAccord">
            <p><span className='category'>Level:</span> {level} </p>
            <p><span className='category'>Casting Time:</span> {castingTime}</p>
            <p><span className='category'>Range:</span> {range}</p>
            <p><span className='category'>Duration:</span> {duration}</p>
            <p><span className='category'>Description:</span>: {description}</p>
            <div className="spellTitle" onDoubleClick={() => {setNotes(true)}}>
                {editingNotes ? <textarea type="text" value={inputNotes} autoFocus onBlur={() => {setNotes(false), updateNotes(inputNotes, tagArr, spellId)}} onChange={editNotes}/> : <p><span className='category'>Notes:</span> {inputNotes}</p> }
            </div> 
            <div className="spellTags" onDoubleClick={() => {setTags(true)}}>
                {editingTags ? <input type="text" value={inputTags} autoFocus onBlur={() => {setTags(false), updateTags(inputNotes, tagArr, spellId)}} onChange={editTags}/> : <p><span className='category'>Tags:</span> {inputTags}</p> }
            </div>
        </div>
         }
        </div>
    );
}

export default SpellComponent;