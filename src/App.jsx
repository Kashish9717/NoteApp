// App.jsx
import { useState, useEffect } from "react"
import Navbar from "./Components/Navbar"
import AddNote from "./Components/AddNote"
import NotesList from "./Components/NotesList"

function App(){

  // ================= NOTES STATE =================
  // Ye array me saare notes store honge
  const [notes,setNotes] = useState([])

  // ================= SEARCH STATE =================
  // Navbar me jo user type karega wo search me save hoga
  const [search,setSearch] = useState("")

  // ================= SAVE NOTES TO LOCALSTORAGE =================
  // Jab bhi notes change hote hain, localStorage me save ho jaaye
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  // ================= LOAD NOTES FROM LOCALSTORAGE =================
  // Page reload hone par pehle se saved notes load ho jaaye
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"))
    if(savedNotes){
      setNotes(savedNotes)
    }
  }, [])

  // ================= ADD NOTE =================
  // AddNote component se ye function call hoga
  function addNote(title,desc){
    const newNote = {
      id: Date.now(), // unique id for each note
      title,
      desc,
      pinned: false // future ke liye pin feature ready
    }
    setNotes([...notes,newNote]) // purane notes + naya note
  }

  // ================= DELETE NOTE =================
  function deleteNote(index){
    // filter se selected note remove karte hain
    const updated = notes.filter((_,i)=> i !== index)
    setNotes(updated)
  }

  // ================= FILTER NOTES (SEARCH BAR) =================
  const filteredNotes = notes.filter((note)=>
    // title ya desc me search text match hona chahiye
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.desc.toLowerCase().includes(search.toLowerCase())
  )

  // ================= UI =================
  return(
    <div className="min-h-screen bg-slate-900 text-white">

      {/* Navbar me search bar aur login/logout hoga */}
      <Navbar setSearch={setSearch}/>

      {/* Main layout - flex se 2 panels */}
      <div className="flex gap-6 p-6">

        {/* LEFT SIDE : Add Note panel */}
        <div className="w-1/3">
          <AddNote addNote={addNote}/>
        </div>

        {/* RIGHT SIDE : Notes list panel */}
        <div className="w-2/3">
          <NotesList notes={filteredNotes} deleteNote={deleteNote}/>
        </div>

      </div>
    </div>
  )
}

export default App