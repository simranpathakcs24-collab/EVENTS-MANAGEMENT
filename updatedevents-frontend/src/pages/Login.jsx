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
      navigate("/Home");
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    }
  };

  return (
     <div
       className="min-h-screen bg-cover bg-center p-10"
       style={{ backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/027/231/618/non_2x/illustration-graphic-of-aesthetic-background-template-with-subtle-pastel-colors-and-nature-motifs-vector.jpg?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
    <div className="max-w-md mx-auto bg-gradient-to-r p-6 rounded shadow animate-fadeIn  hover:scale-105 transition-transform" >
      <h2 className="text-4xl font-heading font-semibold mb-4 text-center"  style ={{color:"darkcyan"}}>LOGIN</h2>
      {err && <div className="bg-red-100 p-2 mb-3 rounded">{err}</div>}
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded font-primary font-extrabold"  style ={{color:"lightcoral"}} />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="p-2 border rounded font-primary font-extrabold"   style ={{color:"lightcoral"}} />
        <button className="bg-red-600 font-heading  font-semibold text-white py-2 rounded hover:scale-105 transition-transform">Login</button>
      </form>
    </div>
    </div>
  );
}
