import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

const Report = ({ onEdit, fetchFlag }) => {
  const [report, setReport] = useState([]);

  const fetchData = async () => {
    const snapshot = await getDocs(collection(db, "attendance"));
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setReport(data);
  };

  useEffect(() => {
    fetchData();
  }, [fetchFlag]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      await deleteDoc(doc(db, "attendance", id));
      fetchData();
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow transition hover:shadow-lg">
      <h3 className="text-lg font-semibold text-blue-700 mb-4">
        📊 Attendance Reports
      </h3>
      {report.length === 0 ? (
        <p className="text-gray-500">No attendance marked yet.</p>
      ) : (
        <ul className="space-y-2">
          {report.map((item) => (
            <li
              key={item.id}
              className="bg-gray-50 p-4 rounded shadow-sm hover:bg-gray-100 transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <strong>{item.className}</strong> – {item.date}
                  <br />
                  ✅ {item.present?.join ? item.present.join(", ") : "No students marked"}

                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Report;
