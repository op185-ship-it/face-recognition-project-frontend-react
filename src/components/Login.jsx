import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const handleLogin = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        // expected shape: { name, role, token, userId? }
        console.log(data);
        
        setUser(data);
        navigate("/", { replace: true });
        return;
      }

      const message = await res.text().catch(() => "");
      alert(message || "Login failed");
    } catch (err) {
      alert(
        `Cannot reach server. Check VITE_API_BASE_URL and backend/CORS.\n\n${String(err)}`,
      );
    }
  };

  return (
    <div className="h-screen flex justify-center align-middle">
    <div className="place-self-center">
  <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Login</legend>

  <label className="label">Email</label>
  <input
  type="email"
  className="input"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

  <label className="label">Password</label>
  <input
  type="password"
  className="input"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

  <button className="btn btn-neutral mt-4" onClick={handleLogin} >Login</button>
  </fieldset>
    </div>
    </div>
  );
}

export default Login;
