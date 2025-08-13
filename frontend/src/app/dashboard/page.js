"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [queue, setQueue] = useState([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }
    loadQueue(token);
  }, []);

  const loadQueue = (token) => {
    axios
      .get("http://localhost:5000/queue", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setQueue(res.data))
      .catch((err) => console.error(err));
  };

  const updateStatus = (id, status) => {
    const token = localStorage.getItem("token");
    axios
      .put(
        `http://localhost:5000/queue/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => loadQueue(token));
  };

  const addPatientToQueue = () => {
    const token = localStorage.getItem("token");
    axios
      .post(
        "http://localhost:5000/queue",
        { name, contact },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        setName("");
        setContact("");
        loadQueue(token);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to add patient");
      });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Queue Management</h1>
        <Link
          href="/appointments"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Appointment Management
        </Link>
      </div>

      {/* Add new patient form */}
      <div className="mb-6 p-4 border rounded bg-gray-50">
        <h2 className="font-bold mb-2">Add New Patient to Queue</h2>
        <input
          className="border p-2 mb-2 w-full"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border p-2 mb-2 w-full"
          placeholder="Contact Info"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
        <button
          onClick={addPatientToQueue}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add to Queue
        </button>
      </div>

      {/* Queue list */}
      {queue.map((patient) => (
        <div
          key={patient.id}
          className="border p-3 mb-2 flex justify-between items-center"
        >
          <span>
            #{patient.queueNumber} — {patient.name} — {patient.queueStatus}
          </span>
          <div>
            <button
              onClick={() => updateStatus(patient.id, "with doctor")}
              className="mr-2 bg-yellow-500 px-2 py-1 rounded text-white"
            >
              With Doctor
            </button>
            <button
              onClick={() => updateStatus(patient.id, "completed")}
              className="bg-green-500 px-2 py-1 rounded text-white"
            >
              Completed
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
