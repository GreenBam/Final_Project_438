import { useEffect, useState } from "react";
// STEP 3: add the imports this file needs
//   - add useEffect to the 'react' import above
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from './firebase';
// (Until you do this, the app shows "collection is not defined" errors.)
import TodoItem from "./TodoItem";
import "./App.css";

function App() {
    const [todos, setTodo] = useState([]);

    // STEP 4 (prefilled): load todos from Firebase when the app starts
    async function getTodosFromDb() {
        try {
            // Gets all documents from the collection "todos"
            const querySnapshot = await getDocs(collection(db, "todos"));
            // querySnapshot.docs is an array of documents.
            // "..." spreads what todo.data() returns, then we add Firebase's id.
            const fetchedTodos = querySnapshot.docs.map((todo) => ({
                ...todo.data(),
                id: todo.id,
            }));
            setTodo(fetchedTodos);
        } catch (e) {
            console.error("Error fetching todos: ", e);
        }
    }

    // Runs once, after the first render (empty dependency array)
    useEffect(() => {
        getTodosFromDb();
    }, []);

    // STEP 5 (prefilled): add the todo to Firebase first, then update state
    async function addTodo() {
        const todoText = prompt("What is your todo?");
        if (!todoText) return; // user clicked Cancel or left it blank

        try {
            // Adds a document to the collection "todos".
            // Note: no id here, Firebase generates one for us.
            const todoRef = await addDoc(collection(db, "todos"), {
                text: todoText,
            });
            const newTodos = todos.concat([{ id: todoRef.id, text: todoText }]);
            setTodo(newTodos);
        } catch (e) {
            console.error("Error adding todo: ", e);
        }
    }

    return (
        <div className="App">
            <button onClick={addTodo}>Add a TODO</button>
            <h1>TODO list</h1>
            <ul>
                {todos.map((todo) => (
                    <TodoItem key={todo.id} content={todo.text} />
                ))}
            </ul>
        </div>
    );
}

export default App;
