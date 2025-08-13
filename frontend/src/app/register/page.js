"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/auth/register", {
        username,
        password,
      });
      alert("Registration successful! Please login.");
      router.push("/"); // Redirect to login page
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded w-80 shadow">
        <h2 className="mb-4 text-center font-bold text-lg">Register Staff</h2>

        <input
          className="border p-2 mb-2 w-full"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="border p-2 mb-4 w-full"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={register}
          className="bg-green-500 w-full py-2 text-white rounded mb-2"
        >
          Register
        </button>

        <button
          onClick={() => router.push("/")}
          className="bg-gray-400 w-full py-2 text-white rounded"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
