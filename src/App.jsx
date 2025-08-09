import React, { useState } from "react";
import Model from "./components/Model";

function App() {
  const [isModelEnable, setModelEnable] = useState(false);

  return (
    <div className="h-screen bg-blue-400 flex flex-col justify-center items-center gap-5">
      <h1 className="text-4xl font-bold ">welcome to dashboard.</h1>
      <button
        className="px-5 py-3 bg-white text-xl rounded-2xl hover:bg-gray-300 font-bold cursor-pointer"
        onClick={() => setModelEnable(true)}
      >
        Click here
      </button>
      {isModelEnable && <Model onClose={() => setModelEnable(false)} />}
    </div>
  );
}

export default App;
