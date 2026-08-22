import { useEffect, useState } from "react";
import { X, Save, User, Mail, Phone } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

function EditProfileModal({
  isOpen,
  onClose,
  user,
  onProfileUpdated,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  if (!isOpen) return null;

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

      const res = await API.put(
        "/users/profile",
        formData
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...JSON.parse(localStorage.getItem("user")),
          ...res.data,
        })
      );

      toast.success("Profile updated");

      if (onProfileUpdated) {
        onProfileUpdated(res.data);
      }

      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative">

        {/* Close */}

        <button
          onClick={onClose}
          className="absolute top-5 right-5 hover:text-red-500"
        >
          <X size={24} />
        </button>

        {/* Title */}

        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Edit Profile
        </h2>

        <p className="text-slate-500 mb-8">
          Update your account information.
        </p>

        <form
          onSubmit={handleSave}
          className="space-y-5"
        >

          {/* Name */}

          <div>

            <label className="block mb-2 font-medium">
              Name
            </label>

            <div className="relative">

              <User
                size={18}
                className="absolute left-3 top-3 text-slate-400"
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

          {/* Email */}

          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="absolute left-3 top-3 text-slate-400"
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

          {/* Phone */}

          <div>

            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <div className="relative">

              <Phone
                size={18}
                className="absolute left-3 top-3 text-slate-400"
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

          {/* Buttons */}

          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
            >

              <Save size={18} />

              {loading
                ? "Saving..."
                : "Save Changes"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditProfileModal;