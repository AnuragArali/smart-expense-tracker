import { useEffect, useState } from "react";
import { Camera, Upload } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

function AvatarUpload({ user, onUploadSuccess }) {
  const [preview, setPreview] = useState(() => user?.avatar || "");
  const [objectUrl, setObjectUrl] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  const initials = (user?.name || "User")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    setFile(selected);
    const imageURL = URL.createObjectURL(selected);
    setObjectUrl(imageURL);
    setPreview(imageURL);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please choose an image first.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("avatar", file);

      const res = await API.post("/users/avatar", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const updatedUser = {
        ...user,
        avatar: res.data.avatar,
      };

      toast.success("Profile picture updated!");

      if (onUploadSuccess) {
        onUploadSuccess(updatedUser);
      }
    } catch (error) {
      console.error(error);

      toast.error(error?.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 w-full">
      <h2 className="text-3xl font-bold text-center text-slate-800 dark:text-white mb-8">
        Change Profile Picture
      </h2>

      <div className="flex flex-col items-center">
        {preview ? (
          <img
            src={preview}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
          />
        ) : (
          <div className="w-40 h-40 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 flex items-center justify-center text-white text-5xl font-bold shadow-lg">
            {initials}
          </div>
        )}

        <label className="mt-8 cursor-pointer bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white transition px-6 py-3 rounded-xl flex items-center gap-2">
          <Camera size={20} />
          Choose Image
          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            hidden
            onChange={handleFileChange}
          />
        </label>

        <button
          type="button"
          onClick={handleUpload}
          disabled={loading}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-8 py-3 rounded-xl flex items-center gap-2 transition"
        >
          <Upload size={20} />
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
}

export default AvatarUpload;
