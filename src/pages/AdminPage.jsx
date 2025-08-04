import React, { useState } from "react";
import AdminPanel from "../components/AdminPanel";
import AdminAuth from "../components/AdminAuth";

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      {!loggedIn ? (
        <AdminAuth onLogin={setLoggedIn} />
      ) : (
        <AdminPanel />
      )}
    </div>
  );
}
