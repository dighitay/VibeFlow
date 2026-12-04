import { useState } from "react";
import axios from "axios";

export default function Register({ setShowRegister }) {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register",{
        name,
        email,
        password
      });

      alert(res.data.message);
      setShowRegister(false);

    } catch (err) {
      alert("Registration failed");
      console.log(err);
    }
  };

  return (
    <div className="text-center text-white">
      <h2 className="text-3xl mb-6 font-bold">Register</h2>

      <input
        className="p-3 m-2 w-full text-black rounded"
        placeholder="Name"
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        className="p-3 m-2 w-full text-black rounded"
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        className="p-3 m-2 w-full text-black rounded"
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button
        onClick={handleRegister}
        className="bg-white text-black px-6 py-3 rounded-full mt-4 w-full"
      >
        Register
      </button>

      <p className="mt-4 cursor-pointer text-sm"
         onClick={()=>setShowRegister(false)}>
        Already user? Login
      </p>
    </div>
  );
}
