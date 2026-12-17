import { useParams, useNavigate } from "react-router-dom";

const drivers = [
  {
    id: 1,
    name: "Rakib Hasan",
    location: "Chittagong",
    vehicleType: "Private Car",
    experience: "3 Years",
    bio: "Experienced driver who loves long journeys.",
  },
  {
    id: 2,
    name: "Sakib Ahmed",
    location: "Dhaka",
    vehicleType: "Truck",
    experience: "5 Years",
    bio: "Professional truck driver.",
  },
  {
    id: 3,
    name: "Nabil Islam",
    location: "Sylhet",
    vehicleType: "Motorcycle",
    experience: "2 Years",
    bio: "Passionate about safe driving.",
  },
];

function DriverProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const driver = drivers.find((item) => item.id === Number(id));

  if (!driver) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Driver Not Found</h1>
        <button
          onClick={() => navigate("/community/network")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Back to Driver Network
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/community/network")}
        className="mb-6 text-blue-600 font-semibold"
      >
        ← Back to Driver Network
      </button>

      <div className="bg-white rounded-xl shadow-md border p-6 max-w-xl">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 mb-4">
          {driver.name.charAt(0)}
        </div>

        <h1 className="text-3xl font-bold text-gray-800">
          {driver.name}
        </h1>

        <div className="mt-5 space-y-3 text-gray-700">
          <p><strong>Location:</strong> {driver.location}</p>
          <p><strong>Vehicle Type:</strong> {driver.vehicleType}</p>
          <p><strong>Experience:</strong> {driver.experience}</p>
          <p><strong>About:</strong> {driver.bio}</p>
        </div>
      </div>
    </div>
  );
}

export default DriverProfile;