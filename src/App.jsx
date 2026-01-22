import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numbers, setNumbers] = useState(false);
  const [characters, setCharacters] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  function generatePassword() {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numbers) str += "0123456789";
    if (characters) str += "!@#$%^&*()";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }

  useEffect(() => {
    generatePassword();
  }, [length, numbers, characters]);

  function copyPassword() {
    passwordRef.current.select();
    navigator.clipboard.writeText(password);
    alert("Copied!");
  }

  return (
    <div className="container">
      <h2>Password Generator</h2>

      <div className="box">
        <input
          type="text"
          value={password}
          ref={passwordRef}
          readOnly
          className="input"
        />

        <button onClick={copyPassword} className="btn">
          Copy
        </button>
      </div>

      <div className="controls">
        <div>
          <input
            type="range"
            min="6"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <label> Length: {length}</label>
        </div>

        <div>
          <input
            type="checkbox"
            checked={numbers}
            onChange={() => setNumbers(!numbers)}
          />
          <label> Numbers</label>
        </div>

        <div>
          <input
            type="checkbox"
            checked={characters}
            onChange={() => setCharacters(!characters)}
          />
          <label> Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
