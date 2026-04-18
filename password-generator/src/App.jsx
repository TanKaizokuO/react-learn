import { useState, useCallback, useEffect, useRef } from "react";

import "./App.css";

function App() {
  const [color, setColor] = useState("blue");
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [symbolAllowed, setSymbolAllowed] = useState(false);
  const [uppercaseAllowed, setUppercaseAllowed] = useState(false);

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let characterPool = "abcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) characterPool += numbers;
    if (symbolAllowed) characterPool += symbols;
    if (uppercaseAllowed) characterPool += uppercase;

    let password = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characterPool.length);
      password += characterPool[randomIndex];
    }

    setPassword(password);
  }, [length, numberAllowed, symbolAllowed, uppercaseAllowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, symbolAllowed, uppercaseAllowed]);

  const changeColor = (color) => {
    setColor(color);
  };

  const copyToClipboard = ({ password }) => {
    passwordRef.current?.select();
    navigator.clipboard.writeText(password).then(
      () => {
        setTimeout(() => {
          changeColor("green");
        }, 1000);
      },
      (err) => {
        setTimeout(() => {
          changeColor("red");
        }, 1000);
      },
    );
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-300">
        <div className="w-full max-w-md bg-grey shadow-lg rounded-2xl p-6">
          <h1 className="text-2xl font-bold text-center mb-6">
            Password Generator
          </h1>

          {/* Password Display */}
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              value={password}
              placeholder="password"
              readOnly
              ref={passwordRef}
              className="flex-1 px-3 py-2 border rounded-lg bg-gray-50 focus:outline-none"
            />
            <button
              className={`px-4 py-2  text-white rounded-lg transition`}
              style={{ backgroundColor: color }}
              onClick={() => {
                copyToClipboard(password);
              }}
            >
              Copy
            </button>
          </div>

          {/* Length Slider */}
          <div className="mb-4">
            <label className="block mb-2 font-medium">Length: {length}</label>
            <input
              type="range"
              name="length"
              min="4"
              max="15"
              value={length}
              onChange={(event) => {
                setLength(event.target.value);
              }}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Options */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="numberAllowed">Include Numbers</label>
              <input
                type="checkbox"
                id="numberAllowed"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
                className="w-4 h-4"
              />
            </div>

            <div className="flex items-center justify-between">
              <label htmlFor="symbolAllowed">Include Symbols</label>
              <input
                type="checkbox"
                id="symbolAllowed"
                checked={symbolAllowed}
                onChange={() => setSymbolAllowed((prev) => !prev)}
                className="w-4 h-4"
              />
            </div>

            <div className="flex items-center justify-between">
              <label htmlFor="uppercaseAllowed">Include Uppercase</label>
              <input
                type="checkbox"
                id="uppercaseAllowed"
                checked={uppercaseAllowed}
                onChange={() => setUppercaseAllowed((prev) => !prev)}
                className="w-4 h-4"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
