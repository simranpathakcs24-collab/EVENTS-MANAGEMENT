import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EventDetail from "./pages/EventDetail";
import CreateEvent from "./pages/CreateEvent";
import MyPurchases from "./pages/MyPurchases";
import ProtectedRoute from "./components/ProtectedRoute";
import EditEvent from "./pages/EditEvent";
import Hero from "./pages/Hero";
import { getUser } from "./utils/auth"; 
export default function App() {
  const user = getUser();

//import Home from "./pages/Home";


  return (
   <div className="min-h-screen flex flex-col" style={{backgroundColor:'#f7f1e3'}}>
      <Navbar />
      <main className="container mx-auto px-4 py-6 appBackground min-h-screen">
        <Routes>
          <Route path="/" element={<Hero/>} />
          <Route path="/Home" element={<Home />} />
          
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/create"
            element={
              <ProtectedRoute requiredRole="manager">
                <CreateEvent />
              </ProtectedRoute>
            }
          />
          <Route
            path="/purchases"
            element={
              <ProtectedRoute>
                <MyPurchases />
              </ProtectedRoute>
            }
          />
          <Route path="/events/:id/edit" element={<EditEvent />} />

        </Routes>
      </main>
    </div>
    
  );
}
