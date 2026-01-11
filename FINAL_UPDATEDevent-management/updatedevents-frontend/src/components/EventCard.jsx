import React from "react";
import { Link } from "react-router-dom";
import { getUser } from "../utils/auth";
import api from "../api";
import { FaMapMarkerAlt, FaCalendarAlt, FaRupeeSign, FaTrash } from "react-icons/fa";

export default function EventCard({ event, onDelete }) {
  const user = getUser();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    try {
      await api.delete(`/events/${event._id}`);
      onDelete(event._id);
      alert("Event deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete event because it's already purchased or an error occurred.");
    }
  };

  const canDelete =
    user && user.role === "manager" && event.managerId === user._id;

  return (
    <div className="bg-white/20  border border-white/30 rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:scale-[1.04] hover:border-yellow-400 duration-300">

      {/* Event Image */}
      <div className="h-40 w-full overflow-hidden">
         <Link
            to={`/events/${event._id}`}
            
          >
        <img
          src={
            event.imageUrl ||
            "https://images.unsplash.com/photo-1515168833906-d2a3b82b3023?auto=format&fit=crop&w=1000&q=80"
          }
          alt={event.title}
          className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
        />
</Link>
      </div>

      {/* Content */}
      <div className="p-5 text-black">
        <h2 className="text-xl font-extrabold mb-2 font-heading">{event.title}</h2>

        <p className="flex items-center gap-2 text-sm mb-1 opacity-90">
          <FaMapMarkerAlt className="text-black-300 font-primary" /> {event.location}
        </p>

        <p className="flex items-center gap-2 text-sm mb-1 opacity-90">
          <FaCalendarAlt className="text-black-300" />{" "}
          {new Date(event.date).toLocaleString()}
        </p>

        <p className="flex items-center gap-2 text-sm mb-4 opacity-90">
          <FaRupeeSign className="text-black-300" /> {event.price}
        </p>

        {/* Buttons */}
        <div className="flex justify-between items-center">

          {/* View Details */}
          <Link
            to={`/events/${event._id}`}
            className="px-3 py-1 bg-blue-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition"
          >
            View
          </Link>

          {/* Delete Button (Manager Only) */}
          {canDelete && (
            <button
              onClick={handleDelete}
              className="p-2 bg-red-600 text-white rounded-lg hover:bg-yellow-700 transition flex items-center gap-2"
            >
              <FaTrash /> Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
