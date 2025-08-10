interface DoctorCardProps {
  name: string;
  specialization: string;
  gender: string;
  location: string;
  slots: string;
}

export default function DoctorCard({ name, specialization, gender, location, slots }: DoctorCardProps) {
  return (
    <div className="border p-4 rounded shadow-md bg-white">
      <h2 className="font-bold text-lg">{name}</h2>
      <p className="text-sm text-gray-700">Specialization: {specialization}</p>
      <p className="text-sm">Gender: {gender}</p>
      <p className="text-sm">Location: {location}</p>
      <p className="text-sm">Available Slots: {slots}</p>
    </div>
  );
}
