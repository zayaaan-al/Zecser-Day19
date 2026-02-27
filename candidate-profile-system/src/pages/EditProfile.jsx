import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function EditProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "Al Zayan",
    role: "MERN Stack Developer",
    location: "Kerala, India",
    about: "Passionate developer building scalable apps.",
  });

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4">

        <h2 className="text-xl font-bold">Edit Profile</h2>

        <input
          className="w-full border p-2 rounded-lg"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded-lg"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        />

        <textarea
          className="w-full border p-2 rounded-lg"
          value={form.about}
          onChange={(e) => setForm({ ...form, about: e.target.value })}
        />

        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate("/profile")}
            className="px-4 py-2 bg-gray-400 text-white rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}