import { useState } from "react";
function App() {
  const [textinput, setTextinput] = useState("");
  console.log(textinput);
  return (
    <div className="h-screen w-screen bg-slate-200 items-center justify-center">
      <div className="flex items-center justify-center flex-col gap-4 text-3xl font-bold">
        <h1>Text Translator</h1>
        <div className="flex items-center justify-center flex-col gap-4">
          <textarea name="Text to Translate" id="text-to-translate" className="bg-white h-30 w-[500px] rounded-md border-2 border-gray-300 text-lg p-2 px-4" onChange={(e) => setTextinput(e.target.value)} ></textarea>
          <textarea name="Translated Text" id="translated-text" className="bg-white h-30 w-[500px] rounded-md border-2 border-gray-300 text-lg p-2 px-4"></textarea>
        </div>

        <div className="flex items-center justify-center flex-col gap-4">
          <select name="source-language" id="source-language" className="bg-white rounded-md border-2 border-gray-300 text-lg p-2 px-4">
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
          </select>
        </div>

        <div className="flex items-center justify-center flex-col gap-4">
          <button className="bg-blue-500 text-white p-2 px-4 rounded-md">Translate</button>
          <button className="bg-red-500 text-white p-2 px-4 rounded-md">Clear</button>
        </div>
      </div>
    </div>
  )
}

export default App;