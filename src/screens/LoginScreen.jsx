import { useState } from "react";
import { useNavigate } from "react-router";

const LoginScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  let navigate = useNavigate();

  const handSubmit = async () => {
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      //بهارات
      if (res.status !== 200) {
        alert("Login failed");
        return;
      }

      const jsonResp = await res.json();
      localStorage.setItem("aon_token", jsonResp.accessToken);
      navigate("/", { replace: true });
    } catch (error) {
      console.log("Error during login:", error);
    }
  };

  return (
    <div className="center">
      <h1>Login Page</h1>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        type="text"
        placeholder="Username"
      />
      <br />
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="Password"
      />
      <br />

      <button onClick={handSubmit}>Login</button>
    </div>
  );
};

export default LoginScreen;
