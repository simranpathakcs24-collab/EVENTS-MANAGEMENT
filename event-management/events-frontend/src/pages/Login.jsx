import React, { useState } from "react";
import api from "../api";
import { saveAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      saveAuth(res.data);
      navigate("/");
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    }
  };

  return (
     <div
      className="min-h-screen bg-cover bg-center p-10" style={{ backgroundImage:
          "url('https://thumbs.dreamstime.com/b/wedding-planner-notebook-colorful-floral-background-event-preparation-glasses-coffee-stationery-arrangement-organization-398666387.jpg?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
    <div className="max-w-md mx-auto bg-gradient-to-r p-6 rounded shadow animate-fadeIn  hover:scale-105 transition-transform" style={{backgroundColor:"lightcoral",borderColor:'black',marginTop:'150px'}}>
      <h2 className="text-4xl font-semibold mb-4 text-center"  style ={{color:"black"}}>LOGIN</h2>
      {err && <div className="bg-red-100 p-2 mb-3 rounded">{err}</div>}
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="p-2 border rounded" />
        <button className="bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
    </div>
    </div>
  );
}
