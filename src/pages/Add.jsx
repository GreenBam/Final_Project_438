import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import SpellComponent from "../components/SpellComponent.jsx";
import './Add.css'
import { collection, addDoc, getDocs, updateDoc, doc } from "firebase/firestore";
import { auth, db } from '../firebase.js';
import { Link, useNavigate } from "react-router-dom";


function Home() {
    const BASE_URL = "https://www.dnd5eapi.co/api/2014/spells/";
  const [user, setUser] = useState(null);
  const [name, setName] = useState(null);
  const [spell, setSpell] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is logged in
        setUser(user);
      } else {
        // No user is logged in
        setUser(null);
        // TODO 2c: send logged-out visitors to the /login page
        navigate("/login");
      }
    });
    // Stop listening when the Lounge disappears from the screen
    return unsubscribe;
  }, []);

  async function addSpells() {
    console.warn("Woasdfw");
    try {
          const spellRef = await addDoc(collection(db, "spells"), {
                name: spell.name,
                castingTime: spell.casting_time,
                range: spell.range,
                components: spell.components[0],
                duration: spell.duration,
                description: spell.desc[0],
                notes: "",
                tags:""
          });
          console.warn("Wow");
        } catch (e) {
            console.error("Error adding spell: ", e);
            console.warn("NOO");
        }
  }

async function findSpell(e) {
    e.preventDefault();
    const response = await fetch(BASE_URL + name);
    const newSpell = await response.json();
    setSpell(newSpell);

  }

  return (
    <main>
      <div className='content'>
        <header className="site-header">
          <div className="container header-inner">
            <a className="logo"> Spell Organizer</a>
            <div>
            <button className="btn">
              <Link to="/logout">Log Out</Link>
            </button>
            </div>
          </div>
        </header>
        <div className="main-content">
            <div className="subheader">
      <form onSubmit={findSpell}>
        <label htmlFor="userSpell">Search for a Spell to Add: </label>
        <input
          id="userSpell"
          placeholder="e.g. acid-arrow"
         onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
            </div>
          <div className='inner-content'>
            {spell && <SpellComponent name={spell.name} castingTime={spell.casting_time} range={spell.range} components={spell.components[0]} duration={spell.duration} description={spell.desc[0]} ></SpellComponent>}
            {spell && 
            <button className="btn" onClick={addSpells}>
                <Link to="/Home">Add Spell</Link>
            </button>}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
