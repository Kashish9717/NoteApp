//Right

// NotesList.jsx
import NoteCard from "./NoteCard"

function NotesList({ notes, deleteNote }){

  // Agar notes empty ho to empty message show karo
  if(notes.length === 0){
    return (
      <p className="text-gray-400 text-center mt-10">No Notes Found 😔</p>
    )
  }

  return(
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {notes.map((note,index)=>(
        <NoteCard
          key={note.id} // unique id use karo
          note={note}
          index={index}
          deleteNote={deleteNote}
        />
      ))}

    </div>
  )
}

export default NotesList