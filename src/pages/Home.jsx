import { useEffect, useState } from "react";
import SpellComponent from "../components/SpellComponent.jsx";
import { onAuthStateChanged } from "firebase/auth";
import './Home.css'
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { auth, db } from '../firebase.js';
import { Link, useNavigate } from "react-router-dom";


function Home() {
  const [user, setUser] = useState(null);

  const [spells, setSpells] = useState([]);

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

  async function getSpellsFromDb() {
      try {
        //sort by index here
          const querySnapshot = await getDocs(collection(db, "spells"));
          const fetchedSpells = querySnapshot.docs.map((spell) => ({
            ...spell.data(),
            id: spell.id,
          }));
          //fetchedSpells.sort((a,b) => {return a.createdAt - b.createdAt});
          setSpells(fetchedSpells);
      } catch (e) {
          console.error("Error fetching spells: ", e);
      }
  }

  useEffect(() => {
       if (user) {
            // Do this only if the user is signed in.
            getSpellsFromDb();
        }
  }, [user]);

  /* async function addSpells(name, castingTime, range, target, components, duration, description, notes, tags) {
    try {
          const spellRef = await addDoc(collection(db, "spells"), {
                name: name,
                castingTime: castingTime,
                range: "",
                target: "",
                components: "",
                duration: "",
                description: "",
                notes: "",
                tags:""
          });
          const newSpells = spells.concat([{ 
            id: spellRef.id, 
              name: "",
            castingTime: "",
                range: "",
                target: "",
                components: "",
                duration: "",
                description: "",
                notes: "",
                tags:""
          }]);
          setSpells(newSpells);
        } catch (e) {
            console.error("Error adding spell: ", e);
        }
    
  } */

  async function updateSpells(castingTime, notes, tags, id){
    const newSpells = spells.map(existingSpell => {
      if (existingSpell.id == id) {
        return { ...existingSpell,
                notes: notes,
                tags:tags}
      } else {
        return existingSpell;
      }
    });
    setSpells(newSpells);

    const spellRef = doc(db, "spells", id);
    await updateDoc(spellRef, {castingTime: castingTime, 
                notes: notes,
                tags:tags})
  }

  return (
    <main>
      <div className='content'>
        <header className="site-header">
          <div className="container header-inner">
            <h1 className="logo"> Spell Organizer</h1>
            <div>
            <button className="btn">
                <Link to="/add">Add Spell</Link>
            </button>
            <button className="btn">
              <Link to="/logout">Log Out</Link>
            </button>
            </div>
          </div>
        </header>
        <div className="main-content">
            <div className="subheader">
                <div><h2>All Spells</h2></div>
                <div>
                  <label>
                    Filter: 
                    <select name="selectedTags" defaultValue="all">
                      <option value="all">All</option>
                      <option value="banana">Banana</option>
                      <option value="orange">Orange</option>
                    </select>
                  </label>
                  </div>
            </div>
          <div className='inner-content'>
            
            {spells.map((spells) => <SpellComponent key={spells.id} name={spells.name} castingTime={spells.castingTime} range={spells.range} components={spells.components} duration={spells.duration} description={spells.description} notes={spells.notes} tags={spells.notes} spellId={spells.id} updateSpells={updateSpells}/>)}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
