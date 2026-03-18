// NoteCard.jsx
function NoteCard({note,index,deleteNote}){

  return(
    <div className="bg-slate-800 p-4 rounded-xl shadow-md hover:scale-105 transition">

      {/* Note title */}
      <h3 className="text-lg font-bold text-cyan-400">{note.title}</h3>

      {/* Note description */}
      <p className="text-slate-300 mt-2">{note.desc}</p>

      {/* Delete button */}
      <button
        onClick={()=>deleteNote(index)}
        className="mt-4 bg-red-500 px-3 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>

    </div>
  )
}

export default NoteCard