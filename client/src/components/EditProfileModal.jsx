import { useState } from "react";
import { X, Save, User, Mail, Phone } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

function EditProfileForm({ user, onClose, onProfileUpdated }) {
  const [formData, setFormData] = useState(() => ({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  }));

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      return toast.error("Name is required");
    }

    if (!formData.email.trim()) {
      return toast.error("Email is required");
    }

    try {
      setLoading(true);

      const res = await API.put("/users/profile", formData);

      toast.success("Profile updated");

      if (onProfileUpdated) {
        onProfileUpdated(res.data);
      }

      onClose();
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div>
        <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
          Name
        </label>

        <div className="relative">
          <User
            size={18}
            className="absolute left-3 top-3.5 text-slate-400"
          />

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
          Email
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute left-3 top-3.5 text-slate-400"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
          Phone Number
        </label>

        <div className="relative">
          <Phone
            size={18}
            className="absolute left-3 top-3.5 text-slate-400"
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600 transition"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition disabled:opacity-50"
        >
          <Save size={18} />
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

function EditProfileModal({ isOpen, onClose, user, onProfileUpdated }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 hover:text-red-500 text-slate-500"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
          Edit Profile
        </h2>

        <p className="text-slate-500 dark:text-slate-400 mb-8">
          Update your account information.
        </p>

        <EditProfileForm
          key={`${user?._id || "user"}-${user?.name}-${user?.email}-${user?.phone}`}
          user={user}
          onClose={onClose}
          onProfileUpdated={onProfileUpdated}
        />
      </div>
    </div>
  );
}

export default EditProfileModal;
