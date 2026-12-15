import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import {Link } from "react-router-dom";
import "./Login.css"

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  function loginUser(e) {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        navigate("/");
      })
      .catch((error) => {
        console.error(error.code, error.message);
        setErrorMessage(error.message);
      });
  }

  return (
    <div className="welcome">
      <h1>Welcome to the Spell Organizer!</h1>
    <div className="centerContent">
      <h2>Log in</h2>
      <form>
        <label htmlFor="email">Email: </label>
        <input value={email} type="email" id="email" name="email"
          onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password: </label>
        <input value={password} type="password" id="password" name="password"
          onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" onClick={loginUser}>Log in</button>
      </form>
              <p>New user? Sign up <Link to="/signup">here</Link> </p>
      {errorMessage && <p className="error">{errorMessage}</p>}
    </div>
    </div>
  );
}

export default Login;
