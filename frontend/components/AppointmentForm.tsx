import { useState, useEffect } from 'react';

interface Doctor {
  id: number;
  name: string;
  availableTimeSlots: string;
}

export default function AppointmentForm() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/doctors')
      .then(res => res.json())
      .then(setDoctors);
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const userId = 1; // Hardcoded or from login
    const res = await fetch('http://localhost:3000/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        doctor: { id: selectedDoctor },
        user: { id: userId },
        date,
        time,
        status: 'booked',
      }),
    });
    const data = await res.json();
    alert('Appointment Booked');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mt-6 bg-white">
      <h2 className="font-semibold mb-2">Book Appointment</h2>
      <select onChange={(e) => setSelectedDoctor(Number(e.target.value))} className="mb-2 w-full p-2 border rounded">
        <option>Select Doctor</option>
        {doctors.map((doc) => (
          <option key={doc.id} value={doc.id}>
            {doc.name}
          </option>
        ))}
      </select>
      <input
        type="date"
        className="mb-2 w-full p-2 border rounded"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <input
        type="time"
        className="mb-2 w-full p-2 border rounded"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        required
      />
      <button className="w-full bg-blue-600 text-white p-2 rounded">Book</button>
    </form>
  );
}
