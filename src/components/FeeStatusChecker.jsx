import React, { useState } from "react";
import { ref, get } from "firebase/database";
import { database } from "../firebaseConfig";

export default function FeeStatusChecker() {
  const [studentId, setStudentId] = useState("");
  const [statusData, setStatusData] = useState(null);
  const [error, setError] = useState("");

  const handleCheckStatus = async () => {
    if (!studentId.trim()) {
      setError("Please enter your student ID");
      setStatusData(null);
      return;
    }

    try {
      const statusRef = ref(database, `feeStatus/${studentId}`);
      const snapshot = await get(statusRef);

      if (snapshot.exists()) {
        setStatusData(snapshot.val());
        setError("");
      } else {
        setStatusData(null);
        setError("No data found for this student ID");
      }
    } catch (err) {
      setError("Failed to fetch data");
      setStatusData(null);
    }
  };

  return (
<div className="max-w-md mx-auto p-6 bg-white dark:bg-gray-800 text-black dark:text-white rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">🧾 Fee Payment Status Checker</h2>
      <input
        type="text"
        placeholder="Enter Student ID"
        className="w-full p-3 rounded mb-3 text-black"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />
      <button
        onClick={handleCheckStatus}
        className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-semibold"
      >
        Check Status
      </button>

      {error && <p className="mt-4 text-red-400">{error}</p>}

      {statusData && (
        <div
          className={`mt-6 p-4 rounded ${
            statusData.status === "Paid" ? "bg-green-700" : "bg-red-700"
          }`}
        >
          <p className="text-lg font-semibold">Name: {statusData.name}</p>
          <p className="text-lg font-semibold">
            Status: {statusData.status === "Paid" ? "✅ Paid" : "❌ Unpaid"}
          </p>
        </div>
      )}
    </div>
  );
}
