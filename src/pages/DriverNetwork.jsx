import { useState } from "react";
import DriverCard from "../components/DriverCard";

const initialDrivers = [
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

function DriverNetwork() {
  const [drivers] = useState(initialDrivers);
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedVehicle, setSelectedVehicle] = useState("All");
  const [following, setFollowing] = useState([]);

  const toggleFollow = (id) => {
    setFollowing((prev) =>
      prev.includes(id)
        ? prev.filter((driverId) => driverId !== id)
        : [...prev, id]
    );
  };

  const filteredDrivers = drivers.filter((driver) => {
    const matchesName = driver.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesLocation =
      selectedLocation === "All" ||
      driver.location === selectedLocation;

    const matchesVehicle =
      selectedVehicle === "All" ||
      driver.vehicleType === selectedVehicle;

    return matchesName && matchesLocation && matchesVehicle;
  });

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        Driver Network
      </h1>

      <p className="text-gray-500 mb-6">
        Discover and connect with other drivers.
      </p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search drivers by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 bg-white text-gray-900 placeholder-gray-400 p-3 rounded-lg w-full mb-4"
      />

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="border p-3 rounded-lg"
        >
          <option value="All">All Locations</option>
          <option value="Chittagong">Chittagong</option>
          <option value="Dhaka">Dhaka</option>
          <option value="Sylhet">Sylhet</option>
        </select>

        <select
          value={selectedVehicle}
          onChange={(e) => setSelectedVehicle(e.target.value)}
          className="border p-3 rounded-lg"
        >
          <option value="All">All Vehicles</option>
          <option value="Private Car">Private Car</option>
          <option value="Truck">Truck</option>
          <option value="Motorcycle">Motorcycle</option>
        </select>

      </div>

      {/* Driver Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {filteredDrivers.map((driver) => (
          <DriverCard
            key={driver.id}
            driver={driver}
            isFollowing={following.includes(driver.id)}
            onFollowToggle={toggleFollow}
          />
        ))}

      </div>

      {/* No Results */}
      {filteredDrivers.length === 0 && (
        <p className="text-gray-500 mt-5">
          No drivers found.
        </p>
      )}

    </div>
  );
}

export default DriverNetwork;