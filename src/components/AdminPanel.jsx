import React, { useState } from "react";
import { ref, set } from "firebase/database";
import { database } from "../firebaseConfig";

export default function AdminPanel() {
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [status, setStatus] = useState("Paid");
  const [message, setMessage] = useState("");

  const handleUpdate = async () => {
    if (!studentId.trim() || !studentName.trim()) {
      setMessage("Please fill all fields");
      return;
    }
    try {
      await set(ref(database, `feeStatus/${studentId}`), {
        name: studentName,
        status,
      });
      setMessage(`Data updated for ID: ${studentId}`);
      setStudentId("");
      setStudentName("");
      setStatus("Paid");
    } catch (error) {
      setMessage("Failed to update data");
    }
  };

  return (
<div className="max-w-md mx-auto p-6 bg-white dark:bg-gray-800 text-black dark:text-white rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">🛠 Admin Panel - Update Fee Status</h2>

      <input
        type="text"
        placeholder="Student ID"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        className="w-full p-3 rounded mb-3 text-black"
      />
      <input
        type="text"
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        className="w-full p-3 rounded mb-3 text-black"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full p-3 rounded mb-4 text-black"
      >
        <option value="Paid">Paid</option>
        <option value="Unpaid">Unpaid</option>
      </select>

      <button
        onClick={handleUpdate}
        className="w-full bg-green-600 hover:bg-green-700 py-2 rounded font-semibold"
      >
        Update Status
      </button>

      {message && <p className="mt-4 text-yellow-400">{message}</p>}
    </div>
  );
}
