import { useState } from "react";
import SkillsSection from "../components/SkillsSection";
import ResumeUpload from "../components/ResumeUpload";

export default function ProfileView() {

  const [editMode, setEditMode] = useState(false);

  const [profile, setProfile] = useState({
    name: "Al Zayan",
    role: "MERN Stack Developer",
    location: "Kerala, India",
    about: "Passionate developer building scalable apps.",
    skills: ["React", "Node.js", "MongoDB"],
    resume: null,
  });

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto space-y-6">

       {/* HEADER */}
<div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-start">

  <div className="space-y-3 w-full">

    {editMode ? (
      <>
        <input
          type="text"
          className="w-full border rounded-lg p-2 font-bold text-lg"
          value={profile.name}
          onChange={(e) =>
            setProfile({ ...profile, name: e.target.value })
          }
          placeholder="Full Name"
        />

        <input
          type="text"
          className="w-full border rounded-lg p-2"
          value={profile.role}
          onChange={(e) =>
            setProfile({ ...profile, role: e.target.value })
          }
          placeholder="Role"
        />

        <input
          type="text"
          className="w-full border rounded-lg p-2"
          value={profile.location}
          onChange={(e) =>
            setProfile({ ...profile, location: e.target.value })
          }
          placeholder="Location"
        />
      </>
    ) : (
      <>
        <h2 className="text-2xl font-bold">{profile.name}</h2>
        <p>{profile.role}</p>
        <p className="text-sm text-gray-500">{profile.location}</p>
      </>
    )}

  </div>

  <button
    onClick={() => setEditMode(!editMode)}
    className="px-4 py-2 bg-blue-600 text-white rounded-lg ml-6"
  >
    {editMode ? "Cancel" : "Edit Profile"}
  </button>

</div>

        {/* ABOUT */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold mb-3">About</h3>

          {editMode ? (
            <textarea
              className="w-full border rounded-lg p-3"
              value={profile.about}
              onChange={(e) =>
                setProfile({ ...profile, about: e.target.value })
              }
            />
          ) : (
            <p>{profile.about}</p>
          )}
        </div>

        {/* SKILLS */}
        <SkillsSection
          skills={profile.skills}
          editMode={editMode}
          profile={profile}
          setProfile={setProfile}
        />

        {/* RESUME */}
        <ResumeUpload
          editMode={editMode}
          profile={profile}
          setProfile={setProfile}
        />

        {/* SAVE BUTTON */}
        {editMode && (
          <div className="text-right">
            <button
              onClick={() => setEditMode(false)}
              className="px-6 py-2 bg-green-600 text-white rounded-lg"
            >
              Save Changes
            </button>
          </div>
        )}

      </div>
    </div>
  );
}