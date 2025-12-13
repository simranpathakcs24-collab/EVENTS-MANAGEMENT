import React, { useState, useEffect } from "react";
import api from "../api";

export default function MyPurchases() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/purchases/me")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://png.pngtree.com/thumb_back/fh260/background/20220825/pngtree-wedding-planner-concept-desktop-decor-with-notebook-and-flowers-in-top-view-photo-image_38748120.jpg?semt=ais_hybrid&w=740&q=80?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="max-w-4xl mx-auto" >

        <h1 className="text-3xl font-extrabold text-black mb-6 text-center animate-fadeIn" >
          MY PURCHASES
        </h1>

        {loading && (
          <div className="text-center text-gray-300 animate-pulse">
            LOADING ALL PURCHASES...
          </div>
        )}

        {!loading && orders.length === 0 && (
          <div className="text-center text-gray text-lg animate-fadeIn">
            NO PURCHASES HAVE BEEN DONE YET.
          </div>
        )}

        <div className="grid gap-5" >
          {orders.map((o, index) => (
            <div
              key={o._id}
              className="bg-white/20 backdrop-blur-md border border-yellow/20
                         rounded-xl p-5 shadow-lg transform transition
                         hover:scale-[1.02] hover:bg-white/10
                         animate-slideUp"
              style={{ animationDelay: `${index * 0.2}s`}}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-lg font-semibold text-black">
                    {o.eventId?.title || "Event"}
                  </div>
                  <div className="text-sm text-black-300">
                    PURCHASED DATE: {new Date(o.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="text-xl font-bold text-green-400">
                  ₹{o.purchasePrice}
                </div>
              </div>

            
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
