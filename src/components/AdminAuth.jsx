import React, { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function AdminAuth({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      onLogin(true);
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    onLogin(false);
  };

  if (user) {
    return (
      <div>
        <p>Welcome, Admin!</p>
        <button onClick={handleLogout} className="bg-red-600 p-2 rounded">Logout</button>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto p-6 bg-gray-900 text-white rounded shadow-md">
      <h2 className="text-2xl mb-4">Admin Login</h2>
      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 mb-3 text-black rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-3 text-black rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 py-2 rounded font-semibold"
      >
        Login
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
