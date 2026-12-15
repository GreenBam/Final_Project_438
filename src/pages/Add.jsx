import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import SpellComponent from "../components/SpellComponent.jsx";
import './Add.css'
import { collection, addDoc, getDocs, updateDoc, doc } from "firebase/firestore";
import { auth, db } from '../firebase.js';
import { Link, useNavigate } from "react-router-dom";


function Add() {
    const BASE_URL = "https://www.dnd5eapi.co/api/2014/spells/";
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [spell, setSpell] = useState(null);
  const [note, setNotes] = useState("");
  const [tags, setTags] = useState([]);
    const [errorMessage, setErrorMessage] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is logged in
        setUser(user);
      } else {
        // No user is logged in
        setUser(null);
        navigate("/login");
      }
    });
    return unsubscribe;
  }, []);

  async function addSpells() {
    //console.warn("Woasdfw");
              //console.warn(tags);
    try {
          const spellRef = await addDoc(collection(db, "spells"), {
                userId: user.uid,
                level: spell.level,
                name: spell.name,
                castingTime: spell.casting_time,
                range: spell.range,
                components: spell.components[0],
                duration: spell.duration,
                description: spell.desc[0],
                notes: note,
                tags:tags
          });
          
          console.warn("tags: " + tags);
        } catch (e) {
            console.error("Error adding spell: ", e);
            //console.warn("NOO");
        }
  }

async function findSpell(e) {
    e.preventDefault();

    if(e.target.value === ""){
        return;
    }
    const response = await fetch(BASE_URL + name);
    const newSpell = await response.json();
    setSpell(newSpell);

  }

    async function updateSpell(notes, tags, id){

    setNotes(notes);
    setTags(tags);
    
  }

  return (
    <main>
      <div className='content'>
        <header className="site-header">
          <div className="container header-inner">
            <a className="logo"> Spell Organizer</a>
            <div>
            <button className="btn">
              <Link to="/">Back</Link>
            </button>
            <button className="btn">
              <Link to="/logout">Log Out</Link>
            </button>
            </div>
          </div>
        </header>
        <div className="main-content">
            <div className="subheader">
                <div className="search">
                    <form className="findSpell" onSubmit={findSpell}>
                        <label htmlFor="userSpell">Search for a Spell to Add: </label>
                        <input
                        id="userSpell"
                        placeholder="e.g. acid-arrow"
                        onChange={(e) => setName(e.target.value)}
                        />
                        <button type="submit">Search</button>
                    </form>
                    <p>Note: write spells with a dash when there is a space</p>
                </div>
            </div>
          <div className='inner-content'>
            {spell && <SpellComponent name={spell.name} level={spell.level} castingTime={spell.casting_time} range={spell.range} components={spell.components[0]} duration={spell.duration} description={spell.desc[0]} updateNotes={updateSpell} updateTags={updateSpell}></SpellComponent>}
            {spell && 
            <button className="btn" onClick={addSpells}>
                <Link to="/">Add Spell</Link>
            </button>}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Add;
