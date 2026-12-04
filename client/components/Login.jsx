import { useState } from "react";
import axios from "axios";

export default function Login({ setIsAuth, setShowRegister }) {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login",{
        email,
        password
      });

      alert(res.data.message);

      if(res.data.message === "Login successful"){
        localStorage.setItem("vibeflow_auth","true");
        setIsAuth(true);
      }
    } catch (err) {
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div className="text-center text-white">
      <h2 className="text-3xl mb-6 font-bold">Login</h2>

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
        onClick={handleLogin}
        className="bg-white text-black px-6 py-3 rounded-full mt-4 w-full"
      >
        Login
      </button>

      <p className="mt-4 cursor-pointer text-sm"
         onClick={()=>setShowRegister(true)}>
        New user? Register here
      </p>
    </div>
  );
}
