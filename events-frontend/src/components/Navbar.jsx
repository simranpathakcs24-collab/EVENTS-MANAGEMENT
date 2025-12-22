// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { getUser, logout } from "../utils/auth";

// export default function Navbar() {
//   const user = getUser();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//      <nav className="bg-black shadow">

//       <div className="container mx-auto px-4 py-3 flex justify-between items-center">
//         <Link to="/" className="text-xl font-semibold text-white font-heading">WELCOME TO EVENTS MANAGEMENT SYSTEM</Link>

//         <div className="flex items-center gap-3">
//           <Link to="/" className=" px-3 py-1 md:inline text-white rounded border  font-heading hover:scale-105 transition-transform">HOME</Link>
//           {user?.role === "manager" && (
//             <Link to="/create" className="px-3 py-1 text-white rounded border font-heading hover:scale-105 transition-transform">CREATE EVENTS</Link>
//           )}
//           <Link to="/purchases" className="px-3 py-1 text-white rounded border  font-heading hover:scale-105 transition-transform">MY PURCHASES</Link>
//           {!user ? (
//             <>
//               <Link to="/login" className="px-3 py-1 text-white border rounded font-heading hover:scale-105 transition-transform">LOGIN</Link>
//               <Link to="/register" className="px-3 py-1 bg-red-600 text-white rounded font-heading hover:scale-105 transition-transform">REGISTER-NEW USER</Link>
//             </>
//           ) : (
//             <>
//               <span className="px-3 py-1">Hi, {user.username}</span>
//               <button onClick={handleLogout} className="px-3 py-1 bg-red-600 text-black border roundedfont-heading hover:scale-105 transition-transform ">LOG OUT</button>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../utils/auth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsOpen(false);
  };

  const linkBaseStyle = "px-3 py-1 text-white text-sm font-heading rounded hover:scale-110 transition-transform block w-fit";

  return (
    <nav className="bg-lightseagreen shadow w-full relative z-50" style={{backgroundColor:"darkcyan"}}>
      <div className="container mx-auto px-4 py-3">
        
        {/* --- HEADER ROW --- */}
        <div className="flex justify-between items-center">
          <Link to="/" className=" px-3 py-2text-xl md:text-3xl  font-heading text-white truncate">
            EVENTS MANAGEMENT SYSTEM
          </Link>

          <button onClick={() => setIsOpen(!isOpen)} className="text-white md:hidden focus:outline-none">
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/Home" className={linkBaseStyle}>HOME</Link>
            {user?.role === "manager" && <Link to="/create" className={linkBaseStyle}>CREATE EVENTS</Link>}
            <Link to="/purchases" className={linkBaseStyle}>MY PURCHASES</Link>
            {!user ? (
              <>
                <Link to="/login" className={linkBaseStyle}>LOGIN</Link>
                <Link to="/register" className={`${linkBaseStyle} bg-red-600`}>REGISTER-NEW USER</Link>
              </>
            ) : (
              <>
                <span className="px-3 py-2 text-md font-semibold text-light">Hi, {user.username}</span>
                <button onClick={handleLogout} className="px-3 py-2 bg-red-600 text-white font-heading font-semibold rounded hover:bg-lightred-700 text-sm hover:scale-110 transition-transform">LOG OUT</button>
              </>
            )}
          </div>
        </div>

        {/* --- MOBILE DROPDOWN (Smooth Animation) --- */}
        <div className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col gap-4 pb-4 border-t border-gray-800 pt-4 mt-4">
            <Link to="/home" onClick={() => setIsOpen(false)} className={linkBaseStyle}>HOME</Link>
            {user?.role === "manager" && <Link to="/create" onClick={() => setIsOpen(false)} className={linkBaseStyle}>CREATE EVENTS</Link>}
            <Link to="/purchases" onClick={() => setIsOpen(false)} className={linkBaseStyle}>MY PURCHASES</Link>
            {!user ? (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className={linkBaseStyle}>LOGIN</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className={`${linkBaseStyle} bg-red-600`}>REGISTER-NEW USER</Link>
              </>
            ) : (
              <>
                <span className="px-3 py-1 text-md font-semibold text-white">Hi, {user.username}</span>
                <button onClick={handleLogout} className="px-3 py-2 bg-red-600 text-white font-heading font-bold rounded hover:bg-pink-700 text-sm w-fit">LOG OUT</button>
              </>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
}