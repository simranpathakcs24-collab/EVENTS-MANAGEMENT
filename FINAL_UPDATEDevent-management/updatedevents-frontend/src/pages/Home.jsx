import React, { useEffect, useState } from "react";
import api from "../api";
import EventCard from "../components/EventCard";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/events")
      .then((res) => setEvents(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const removeEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e._id !== id));
  };

  return (
    <div
       className="min-h-screen bg-cover bg-center p-10"
       style={{ backgroundImage:
          "url('https://img.freepik.com/free-vector/flower-memphis-line-art-abstract-background-vector_53876-154336.jpg?semt=ais_hybrid&w=740&q=80?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay to darken bg for better readability */}
      <div className="min-h-screen p-6 rounded-xl">

        <h1 className="text-5xl font-extrabold text-center font-heading mb-10 text-black drop-shadow-lg animate-fadeIn">
        SCHEDULED EVENTS
        </h1>

        {loading ? (
          <div className="text-center text-white text-xl animate-pulse">
            LOADING EVENTS......
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 text-center animate-fadeIn" >
            {events.length === 0 ? (
              <p className=" flex justify-center text-center text-white text-lg" style={{color:'lightcoral',alignItems:'center'}}>
            NO EVENTS ARE SCHEDULED , PLEASE CHECK BACK LATER!
              </p>
            ) : (
              events.map((ev) => (
                <div key={ev._id} className="hover:scale-105 transition-transform">
                  <EventCard event={ev} onDelete={removeEvent} />
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
