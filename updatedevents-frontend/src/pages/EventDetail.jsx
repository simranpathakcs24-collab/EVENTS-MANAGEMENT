import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { FaCalendarAlt, FaMapMarkerAlt, FaRupeeSign } from "react-icons/fa";
import { getUser } from "../utils/auth";
import { Link } from "react-router-dom";


export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get(`/events/${id}`)
      .then((res) => setEvent(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const buy = async () => {
    setMessage("");
    try {
      await api.post("/purchases", {
        eventId: id,
        purchasePrice: event.price,
      });
      setMessage("Purchase successful!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Purchase failed");
    }
  };

  if (!event)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl animate-pulse">
        Loading event...
      </div>
    );

    const user = getUser();

const canEdit =
  user &&
  user.role === "manager" &&
  event.managerId === user._id;

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
        style={{backgroundImage: `url(${
        
          "https://png.pngtree.com/thumb_back/fh260/background/20211125/pngtree-latar-estetik-polos-dan-mentahan-background-aesthetic-image_917138.png?auto=format&fit=crop&w=1600&q=80"
        })`,}}
    >
      
            {/* Dark overlay */} 
      <div className="min-h-screen bg-black/30  flex items-center justify-center p-4">

        {/* Glass Card */}
        <div className="max-w-xl max-h-xl bg-black backdrop-blur-lg border border-black/30 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn" style={{padding:'10px'}}>

          {/* Image */}
          <div className=" overflow-hidden">
            <img
              src={
                event.imageUrl ||
                "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1600&q=80"
              }
              alt={event.title}
              className="object-cover hover:scale-110 transition-transform duration-700" style={{width:'100%', height:'250px'}}
            />
          </div>

          {/* Content */}
          <div className="p-8 font-primary" style={{color:'lightseagreen'}}>

            {/* Title */}
            <h2 className="text-4xl font-heading font-extrabold mb-4 text-center" style={{color:'hotpink'}}>
              {event.title}
            </h2>

            {/* Meta info */}
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-90 mb-6">
              <span className="flex items-center gap-2">
                <FaCalendarAlt className=" font-primary font-extrabold text-yellow-300" />
                {new Date(event.date).toLocaleString()}
              </span>

              <span className="flex items-center gap-2 font-primary font-extrabold">
                <FaMapMarkerAlt className="text-yellow-300 font-primary font-extrabold"  />
                {event.location}
              </span>

              <span className="flex items-center gap-2 font-primary font-extrabold">
                <FaRupeeSign className="text-yellow-300 font-primary font-extrabold" />
                {event.price}
              </span>
            </div>

            {/* Description */}
            <p className="text-center text-md font-primary font-extrabold leading-relaxed opacity-95 mb-8" style={{color:'lightseagreen'}}>
              {event.description}
            </p>

            {/* Buy Section */}
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={buy}
                className="px-10 py-3 font-heading bg-yellow-500  text-black font-bold rounded-xl hover:bg-yellow-400 hover:scale-105 transition-all"
              >
                BUY TICKET
              </button>

            {canEdit && (
  <Link
    to={`/events/${event._id}/edit`}
    className="px-8 py-3 bg-blue-600  font-heading text-black font-bold rounded-xl hover:scale-105 transition-allbg-blue-500 transition"
  >
    EDIT EVENT
  </Link>
)}

              {message && (
                <div className="px-4 py-2 bg-black/70 rounded-lg text-white border border-white/20">
                  {message}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
