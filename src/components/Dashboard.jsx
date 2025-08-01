import React, { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import AttendanceForm from "./AttendanceForm";
import Report from "./Report";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [fetchFlag, setFetchFlag] = useState(0); // trigger re-fetch

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const refreshData = () => setFetchFlag((prev) => prev + 1);
  const clearSelection = () => setSelectedAttendance(null);

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <header className="bg-blue-700 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">📘 Student Attendance Tracker</h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition duration-200"
        >
          Logout
        </button>
      </header>
      <main className="p-6 max-w-4xl mx-auto">
        <AttendanceForm
          selectedAttendance={selectedAttendance}
          clearSelection={clearSelection}
          fetchData={refreshData}
        />
        <Report onEdit={setSelectedAttendance} fetchFlag={fetchFlag} />
      </main>
    </div>
  );
};

export default Dashboard;
