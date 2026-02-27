export default function SkillsSection({ skills, editMode, profile, setProfile }) {

  const removeSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setProfile({ ...profile, skills: updated });
  };

  const addSkill = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      setProfile({
        ...profile,
        skills: [...skills, e.target.value],
      });
      e.target.value = "";
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="font-semibold mb-3">Skills</h3>

      <div className="flex flex-wrap gap-2 mb-3">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
          >
            {skill}

            {editMode && (
              <button
                onClick={() => removeSkill(index)}
                className="text-red-500 text-xs"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      {editMode && (
        <input
          type="text"
          placeholder="Add skill and press Enter"
          className="border p-2 rounded-lg w-full"
          onKeyDown={addSkill}
        />
      )}
    </div>
  );
}