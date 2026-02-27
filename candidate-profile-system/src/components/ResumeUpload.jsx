import { useRef } from "react";

export default function ResumeUpload({ editMode, profile, setProfile }) {
  const fileRef = useRef(null);

  const handleUploadClick = () => {
    fileRef.current.click();
  };

  const handleFileChange = (e) => {
    setProfile({
      ...profile,
      resume: e.target.files[0],
    });
  };

  const removeResume = () => {
    setProfile({ ...profile, resume: null });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="font-semibold mb-4 text-lg">Resume</h3>

      {/* Resume Info */}
      {profile.resume ? (
        <div className="bg-green-50 p-3 rounded-lg border border-green-200 mb-4">
          <p className="text-sm text-green-700">
            Uploaded: {profile.resume.name}
          </p>
        </div>
      ) : (
        <p className="text-sm text-gray-500 mb-4">
          No resume uploaded yet.
        </p>
      )}

      {/* Upload Button (Always Visible) */}
      <button
        onClick={handleUploadClick}
        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:scale-105 transition"
      >
        {profile.resume ? "Replace Resume" : "Upload Resume"}
      </button>

      {/* Remove button (only in edit mode) */}
      {editMode && profile.resume && (
        <button
          onClick={removeResume}
          className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg text-sm"
        >
          Remove
        </button>
      )}

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileRef}
        className="hidden"
        accept=".pdf"
        onChange={handleFileChange}
      />
    </div>
  );
}