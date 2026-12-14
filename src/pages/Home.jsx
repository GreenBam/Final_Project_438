import { useEffect, useState } from "react";
import SpellComponent from "../components/SpellComponent.jsx";
import levelsComponent from "../components/levelsComponent.jsx";
import { onAuthStateChanged } from "firebase/auth";
import './Home.css'
import { collection, getDocs, updateDoc, doc, where, query } from "firebase/firestore";
import { auth, db } from '../firebase.js';
import { Link, useNavigate } from "react-router-dom";


function Home() {
  const [user, setUser] = useState(null);

  const [spells, setSpells] = useState([]);

  const [tagsOp, setTags] = useState(new Set());

  const [filterBy, setFilterBy] = useState("All");

  const navigate = useNavigate();
  const levels = [1, 2, 3, 4, 5, 6];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {

        setUser(user);
      } else {

        setUser(null);

        navigate("/login");
      }
    });

    return unsubscribe;
  }, []);

  async function getSpellsFromDb() {
      try {
          const q = query(collection(db, "spells"), where("userId", "==", user.uid));
          const querySnapshot = await getDocs(q);
          //const querySnapshot = await getDocs(collection(db, "spells"));
          const fetchedSpells = querySnapshot.docs.map((spell) => ({
            ...spell.data(),
            id: spell.id,
          }));

          const inTags = new Set();

          let idx = 0;
          while (idx < fetchedSpells.length) {
            let idx2 = 0;
            while(idx2 < fetchedSpells[idx].tags.length){
              inTags.add(fetchedSpells[idx].tags[idx2]);
              idx2++;
            }
            idx++;
          }

          setTags(inTags);
          setSpells(fetchedSpells);
      } catch (e) {
          console.error("Error fetching spells: ", e);
      }
  }

  useEffect(() => {
       if (user) {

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

  async function updateSpells(notes, tags, id){
    const newSpells = spells.map(existingSpell => {
      if (existingSpell.id == id) {
        console.warn("asjoafs" + existingSpell.tags);
        return { ...existingSpell,
                notes: notes,
                tags:tags}
      } else {
        return existingSpell;
      }
    });
    setSpells(newSpells);
    
    const spellRef = doc(db, "spells", id);
    await updateDoc(spellRef, {
                notes: notes,
                tags:tags})
  }

  function filterChange(e){
    setFilterBy(e.target.value);
  }

    const visSpells = spells.filter((spell) => {
    if (filterBy === 'All') {
      return true;
    } else {
      return spell.tags.includes(filterBy);
    }
  });

  //{[...tagsOp].map(tag => <option value={project}> {project} </option>)}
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
            <div className="subheaders">
                <div><h2>All Spells</h2></div>
                <div>
                  <label>
                    Filter: 
                    <select name="selectedTags" defaultValue="All" onChange={filterChange}>
                      <option  value={"All"}> All </option>
                     {[...tagsOp].map(tag => <option key={tag} value={tag}> {tag} </option>)}
                    </select>
                  </label>
                  </div>
            </div>
          <div className='inner-content'>
            <div className="headings">
                <h3 className="level">Level 1</h3>
                <h3 className="level">Level 2</h3>
              </div>
              <h4 className="level">placeholder spell   v</h4>
            {visSpells.map((spells) => <SpellComponent key={spells.id} name={spells.name} level={spells.level} castingTime={spells.castingTime} range={spells.range} components={spells.components} duration={spells.duration} description={spells.description} notes={spells.notes} tags={spells.tags} spellId={spells.id} updateSpells={updateSpells} updateTags={updateSpells}/>)}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
