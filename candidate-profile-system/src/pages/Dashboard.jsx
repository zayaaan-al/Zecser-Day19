import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <button
        onClick={() => navigate("/profile")}
        className="px-5 py-2 bg-blue-600 text-white rounded-lg"
      >
        View Profile
      </button>
    </div>
  );
}