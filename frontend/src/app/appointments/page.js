"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ patientId: "", doctorId: "", time: "" });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }
    loadAppointments(token);
  }, []);

  const loadAppointments = (token) => {
    axios
      .get("http://localhost:5000/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error(err));
  };

  const createAppointment = () => {
    const token = localStorage.getItem("token");
    axios
      .post("http://localhost:5000/appointments", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setForm({ patientId: "", doctorId: "", time: "" });
        loadAppointments(token);
      });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Appointment Management</h1>
        <Link
          href="/dashboard"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Back to Queue
        </Link>
      </div>

      <div className="mb-4 border p-4 rounded">
        <h2 className="font-bold mb-2">Schedule New Appointment</h2>
        <input
          placeholder="Patient ID"
          value={form.patientId}
          onChange={(e) => setForm({ ...form, patientId: e.target.value })}
          className="border w-full p-2 mb-2"
        />
        <input
          placeholder="Doctor ID"
          value={form.doctorId}
          onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
          className="border w-full p-2 mb-2"
        />
        <input
          placeholder="Time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          className="border w-full p-2 mb-2"
        />
        <button
          onClick={createAppointment}
          className="bg-green-500 px-4 py-2 text-white rounded"
        >
          Schedule
        </button>
      </div>

      {appointments.map((appt) => (
        <div
          key={appt.id}
          className="border p-3 mb-2 flex justify-between items-center"
        >
          <span>
            {appt.patient?.name} — {appt.doctor?.name} — {appt.time} — {appt.status}
          </span>
        </div>
      ))}
    </div>
  );
}
