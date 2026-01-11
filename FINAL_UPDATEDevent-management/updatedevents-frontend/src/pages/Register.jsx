import React, { useState } from "react";
import api from "../api";
import { saveAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const res = await api.post("/auth/register", {
        username,
        email,
        password,
        role,
      });

      saveAuth(res.data);
      navigate("/Home");
    } catch (error) {
      setErr(error.response?.data?.errors?.[0]?.msg || "Registration failed");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{ backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/027/231/618/non_2x/illustration-graphic-of-aesthetic-background-template-with-subtle-pastel-colors-and-nature-motifs-vector.jpg?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
    <div className="max-w-md mx-auto mt-10 bg-gradient-to-r backdrop-blur-lg p-8 rounded-xl shadow-lg border-black lg animate-fadeIn ">
     <h2 className="text-4xl font-extrabold mb-6 text-center font-heading" style={{color:'darkcyan'}} >CREATE NEW ACCOUNT</h2>
      {err && (
        <div className="bg-red-100 text-red-700 p-3 mb-4 rounded border border-red-300">
          {err}
        </div>
      )}

      <form onSubmit={submit} className="flex flex-col gap-4" >
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="USERNAME (min 3 chars)"
          className="w-full p-2 border font-semibold font-primary rounded-lg hover:scale-105 transition-transform" style={{color:'lightcoral'}}
          required
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="EMAIL-ID"
          type="email"
          className="w-full p-2  font-semibold font-primary border rounded-lg hover:scale-105 transition-transform" style={{color:'lightcoral'}}
          required
        />

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="PASSWORD (min 8 chars)"
          type="password"
          className="w-full p-2   font-semibold font-primary border rounded-lg hover:scale-105 transition-transform" style={{color:'lightcoral'}}
          required
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2  font-semibold font-primary border rounded-lg hover:scale-105 transition-transform" style={{color:'lightcoral'}}
        >
          <option value="customer">CUSTOMER</option>
          <option value="manager">MANAGER</option>
        </select>

        <button
          className="w-full bg-red-700 text-white py-2 font-heading rounded-lg hover:scale-105 bg-rosepink-700 transition duration-300"
        >
          REGISTER
        </button>
      </form>
    </div>
    </div>
  
  );
}
