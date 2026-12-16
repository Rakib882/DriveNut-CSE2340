import { useNavigate } from "react-router-dom";

function DriverCard({ driver, isFollowing, onFollowToggle }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md p-5 border">

      <h2 className="text-xl font-bold text-gray-800">
        {driver.name}
      </h2>

      <p className="text-gray-600 mt-2">
        Location: {driver.location}
      </p>

      <p className="text-gray-600">
        Vehicle: {driver.vehicleType}
      </p>

      <p className="text-gray-600">
        Experience: {driver.experience}
      </p>

      <p className="text-gray-700 mt-3">
        {driver.bio}
      </p>

      <div className="flex gap-3 mt-4">

        <button
          onClick={() => onFollowToggle(driver.id)}
          aria-pressed={isFollowing}
          className={`px-4 py-2 rounded-lg text-white ${
            isFollowing ? "bg-gray-500" : "bg-blue-600"
          }`}
        >
          {isFollowing ? "Following" : "Follow"}
        </button>

        <button
          onClick={() => navigate(`/community/network/${driver.id}`)}
          className="px-4 py-2 rounded-lg bg-green-600 text-white"
        >
          View Profile
        </button>

      </div>
    </div>
  );
}

export default DriverCard;