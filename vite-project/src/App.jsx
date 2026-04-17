import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [color, setColor] = useState("bg-gray-500");

  function changeColor(color) {
    setColor(color);
  }

  return (
    <>
      {/* create a div that contains a button and a p tag. The button should have the text "Click me".  */}
      <div className={`w-full h-screen duration-300 ${color}`}>
        <div className="fixed flex flex-wrap justify-center items-center w-full h-screen gap-4">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => changeColor("bg-blue-500")}
          >
            Click me to be blue
          </button>
          <button
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => changeColor("bg-green-500")}
          >
            Click me to be green
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
