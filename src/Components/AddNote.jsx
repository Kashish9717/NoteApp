// Left

// AddNote.jsx
import { useState } from "react"

function AddNote({ addNote }){

  // ================= INPUT STATES =================
  const [title,setTitle] = useState("")
  const [desc,setDesc] = useState("")

  // ================= ADD BUTTON FUNCTION =================
  function handleAdd(){

    // Validation: empty input nahi chalega
    if(title === "" || desc === ""){
      alert("Please enter note")
      return
    }

    // Parent function call -> App.jsx me note add hoga
    addNote(title,desc)

    // Input clear
    setTitle("")
    setDesc("")
  }

  return(
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex flex-col gap-4">

      <h2 className="text-xl font-bold text-pink-400">Add New Note</h2>

      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        className="p-2 rounded bg-slate-700 outline-none"
      />

      <textarea
        placeholder="Write your note..."
        value={desc}
        onChange={(e)=>setDesc(e.target.value)}
        className="p-2 rounded bg-slate-700 outline-none"
      />

      <button
        onClick={handleAdd}
        className="bg-green-500 hover:bg-green-600 p-2 rounded"
      >
        Add Note
      </button>

    </div>
  )
}

export default AddNote