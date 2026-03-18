import { useState } from "react"
import AddNote from "./AddNote"
import NotesList from "./NotesList"

function NotesPage(){

  // Main notes state
  const [notes,setNotes] = useState([])

  // Add note
  function addNote(title,desc){

    const newNote = {
      title,
      desc
    }

    setNotes([...notes,newNote])
  }

  // Delete note
  function deleteNote(index){

    const updated = notes.filter((_,i)=>i !== index)
    setNotes(updated)

  }

  return(

    <div className="min-h-screen bg-slate-900 text-white p-6">

      {/* MAIN GRID LAYOUT */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* LEFT SIDE : ADD NOTE */}
        <AddNote addNote={addNote}/>

        {/* RIGHT SIDE : NOTES */}
        <NotesList notes={notes} deleteNote={deleteNote}/>

      </div>

    </div>

  )

}

export default NotesPage