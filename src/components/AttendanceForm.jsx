import React, { useState, useEffect } from "react";
import { db } from "../config/firebase";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";

const AttendanceForm = ({ selectedAttendance, clearSelection, fetchData }) => {
  const [className, setClassName] = useState("");
  const [date, setDate] = useState("");
  const [present, setPresent] = useState("");

  useEffect(() => {
    if (selectedAttendance) {
      setClassName(selectedAttendance.className);
      setDate(selectedAttendance.date);
      setPresent((selectedAttendance.present || []).join(", "));
    }
  }, [selectedAttendance]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!className || !date || !present) {
      alert("Please fill all fields");
      return;
    }

    const attendanceData = {
      className,
      date,
      present: present.split(",").map((s) => s.trim()),
    };

    try {
      if (selectedAttendance) {
        const docRef = doc(db, "attendance", selectedAttendance.id);
        await updateDoc(docRef, attendanceData);
        clearSelection(); // Reset form after edit
      } else {
        await addDoc(collection(db, "attendance"), attendanceData);
      }
      setClassName("");
      setDate("");
      setPresent("");
      fetchData(); // refresh the report
    } catch (err) {
      console.error("Error saving attendance:", err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8 transition hover:shadow-lg">
      <h3 className="text-lg font-semibold text-blue-700 mb-4">
        {selectedAttendance ? "✏️ Edit Attendance" : "📝 Mark Attendance"}
      </h3>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <input
          type="text"
          placeholder="Class (e.g., 10A)"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          rows="3"
          placeholder="Comma-separated present student names"
          value={present}
          onChange={(e) => setPresent(e.target.value)}
          className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded"
          >
            {selectedAttendance ? "Update" : "Submit"}
          </button>
          {selectedAttendance && (
            <button
              type="button"
              onClick={clearSelection}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AttendanceForm;
