import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      await api.post("/events", {
        title,
        location,
        date,
        price,
        capacity,
        imageUrl,
        description,
      });

      alert("Event Created Successfully!");
      navigate("/Home");
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to create event");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center p-6"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/027/231/652/non_2x/illustration-graphic-of-aesthetic-background-template-with-minimalist-pastel-colors-vector.jpg?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="w-full max-w-2xl shadow-2xl rounded-2xl p-10 animate-fadeIn border border-black/30" >

        <h1 className="text-4xl font-semibold text-center mb-8 font-heading bg-gradient-to-r hover:scale-105 transition-transform" style={{color:"darkcyan",padding:"10px"}} >
          CREATE NEW EVENT
        </h1>

        {err && (
          <div className="bg-red-200 text-red-800 p-3 rounded mb-4 shadow-md" >
            {err}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4 bg-gradient" style={{padding:'10px',borderRadius:'10px'}}>

          <input
            type="text"
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform" 
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full p-3 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform" 
          />

          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full p-3 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full p-3 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <input
            type="text"
            placeholder="Image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-3 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <textarea
            placeholder="Event Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            className="w-full p-3 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <button
            type="submit"
            className="w-full p-3  font-extrabold rounded-lg bg-red-600 text-white  font-heading text-xl shadow-lg hover:scale-105 transition-transform"
          >
            CREATE EVENT
          </button>
        </form>
      </div>
    </div>
  );
}

