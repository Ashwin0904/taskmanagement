import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css'

function Login() {
  const [isSignin, setIsSignin] = useState(true); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  const handleSubmit = async () => {
    const url = isSignin
      ? "http://localhost:3333/login"
      : "http://localhost:3333/register";

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    if (isSignin) {
      localStorage.setItem("token", data.token);
      setEmail("");
      setPassword("");
      navigate("/")
    } else {
      alert("Registration successful");
      setEmail("");
      setPassword("");
      setIsSignin(true); 
    }
  };

  return (
    <div className="auth-page">
    <div className="auth-box">
      <h2>{isSignin ? "Sign In" : "Sign Up"}</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {isSignin ? "Sign In" : "Sign Up"}
      </button>

      <p
        onClick={() => {setIsSignin(!isSignin);setEmail("");
  setPassword("");}}  
        style={{ cursor: "pointer", color: "blue" }}
      >
        {isSignin
          ? "Don't have an account? Sign Up"
          : "Already have an account? Sign In"}
      </p>
    </div>
    </div>
  );
}

export default Login;
