// Navbar.jsx
import React, { useState } from 'react'

function Navbar({setSearch}) {
  // ================= MOBILE MENU STATE =================
  const [menuOpen , setMenuOpen] = useState(false)

  // ================= LOGIN / LOGOUT STATE =================
  const[isLoggedIn, setIsLoggedIn] = useState(false)

  // ================= LOGIN/LOGOUT FUNCTION =================
  function handelAuth(){
    if(isLoggedIn){
      setIsLoggedIn(false) 
      alert("Logged out!!")
    } else{
      setIsLoggedIn(true) 
      alert("Logged in!")
    } 
  }

  return (
    <>
      {/* NAVBAR CONTAINER */}
      <nav className="bg-slate-900 text-white px-2 py-6 shadow-lg">

        {/* NAVBAR FLEX */}
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <h1 className="text-2xl font-bold text-pink-400">NoteStore</h1>

          {/* DESKTOP MENU */}
          <ul className='hidden md:flex gap-8 text-2xl text-pink-400'>
            <li className='hover:text-cyan-300 hover:text-3xl cursor-pointer'>Home</li>
            <li className='hover:text-cyan-300 hover:text-3xl cursor-pointer'>Notes</li>
            <li className='hover:text-cyan-300 hover:text-3xl cursor-pointer'>Add Note</li>
          </ul>

          {/* SEARCH BAR */}
          {/* onChange me user input -> setSearch -> App.jsx me notes filter */}
          <input 
            type="text" 
            placeholder='Search Notes.....' 
            onChange={(e) => setSearch(e.target.value)}
            className='hidden md:block px-3 py-1 rounded bg-slate-800 border border-slate-700'
          />

          {/* LOGIN/LOGOUT BUTTON */}
          <button 
            onClick={handelAuth}  
            className="ml-4 bg-green-500 px-3 py-1 rounded hover:bg-green-600">
            {isLoggedIn ? "Logout" : "Login"}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button 
            className='md:hidden text-2xl' 
            onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>

        </div>

        {/* MOBILE MENU LINKS */}
        {menuOpen && (
          <ul className="flex flex-col mt-4 gap-4 md:hidden text-center">
            <li className="hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 cursor-pointer">Notes</li>
            <li className="hover:text-cyan-400 cursor-pointer">Add Note</li>
          </ul>
        )}

      </nav>
    </>
  )
}

export default Navbar