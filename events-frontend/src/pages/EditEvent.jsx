import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    price: "",
    capacity: "",
    imageUrl: "",
  });

  const [message, setMessage] = useState("");

  // Load existing event
  useEffect(() => {
    api.get(`/events/${id}`)
      .then(res => {
        const e = res.data;
        setForm({
          title: e.title,
          description: e.description || "",
          date: e.date.slice(0, 16),
          location: e.location,
          price: e.price,
          capacity: e.capacity,
          imageUrl: e.imageUrl || "",
        });
      })
      .catch(() => setMessage("Failed to load event"));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.put(`/events/${id}`, form);
      navigate(`/events/${id}`);
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed");
    }
  };

  return (
     <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center" 
      style={{ backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/027/231/652/non_2x/illustration-graphic-of-aesthetic-background-template-with-minimalist-pastel-colors-vector.jpg?auto=format&fit=crop&w=1600&q=80?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
    
<div className="w-full max-w-2xl  bg-white/20 shadow-2xl rounded-2xl p-10 animate-fadeIn border border-black">
        <h2 className="text-3xl font-bold mb-6 text-center font-heading hover:scale-105 transition-transform" style={{color:"darkcyan",padding:"10px",borderRadius:"5px"}} >
          UPDATE EVENT
        </h2>

        {message && (
          <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">
            {message}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4 bg-gradient-to-r" style={{padding:"10px",borderRadius:"5px"}} >

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full p-2 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
            required
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-2 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <input
            type="datetime-local"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full p-2 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
            required
          />

          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="w-full p-2 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
            required
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
           className="w-full p-2 font-primary font-extrabold   rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
            required
          />

          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            placeholder="Capacity"
            className="w-full p-2 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
            required
          />

          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full p-2 font-primary font-extrabold rounded-lg border bg-white/70 focus:bg-black/20 shadow-sm focus:shadow-lg transition-all hover:scale-105 transition-transform"
          />

          <button className="w-full bg-red-600 font-heading text-white py-2 rounded hover:bg-blue-700 transition">
            UPDATE EVENT
          </button>
        </form>
      </div>
    </div>
   
  );
}
