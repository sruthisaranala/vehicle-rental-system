
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const response = await api.get(
        `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
      );

      if (response.data.length > 0) {

        const loggedInUser = response.data[0];

        localStorage.setItem(
          "user",
          JSON.stringify(loggedInUser)
        );

        // Redirect according to user role

        if (loggedInUser.role === "admin") {

          navigate("/admin");

        } else {

          navigate("/");

        }

        window.location.reload();

      } else {

        alert("Invalid Credentials");

      }

    } catch (error) {

      console.error("Login Error:", error);
      alert("Something went wrong. Please try again.");

    }

  }

  return (

    <div className='auth-container'>

      <div className='auth-card'>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className='submit-btn'>
            Login
          </button>

        </form>

      </div>

    </div>

  );

}

export default Login;
