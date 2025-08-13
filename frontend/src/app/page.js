"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        username,
        password,
      });
      localStorage.setItem("token", res.data.access_token);
      router.push("/dashboard");
    } catch (err) {
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded w-80 shadow">
        <h2 className="mb-4 text-center font-bold text-lg">Front Desk Login</h2>

        <input
          className="border p-2 mb-2 w-full"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          value={username}
        />

        <input
          className="border p-2 mb-4 w-full"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />

        {/* Login button */}
        <button
          onClick={login}
          className="bg-blue-500 w-full py-2 text-white rounded mb-2"
        >
          Login
        </button>

        {/* Register button */}
        <button
          onClick={() => router.push("/register")}
          className="bg-green-500 w-full py-2 text-white rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}
