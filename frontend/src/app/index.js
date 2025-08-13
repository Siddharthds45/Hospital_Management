import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    const res = await axios.post('http://localhost:3000/auth/login', {
      username, password
    });
    localStorage.setItem('token', res.data.access_token);
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded w-80 shadow">
        <h2 className="mb-4 text-center font-bold">Front Desk Login</h2>
        <input
          className="border p-2 mb-2 w-full"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="border p-2 mb-2 w-full"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login} className="bg-blue-500 w-full py-2 text-white">Login</button>
      </div>
    </div>
  );
}
