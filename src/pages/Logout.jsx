import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import "./Login.css"

function Logout() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

 function logOutUser() {
    signOut(auth).catch((error) => {
      console.error("Error logging out", error);
    });
    navigate("/login");
  }

  return (
    <div className="centerContent">
      <h1>Logout?</h1>
      <form>
      <button onClick={logOutUser}>Log out</button>
      </form>
      {errorMessage && <p className="error">{errorMessage}</p>}
    </div>
  );
}

export default Logout;
