import AvatarUpload from "./AvatarUpload";

function AvatarUploadModal({
  isOpen,
  onClose,
  user,
  onUploadSuccess,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}

        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 hover:bg-red-100 hover:text-red-600 transition flex items-center justify-center text-2xl"
        >
          ×
        </button>

        {/* Upload Component */}

        <AvatarUpload
          user={user}
          onUploadSuccess={(updatedUser) => {
            onUploadSuccess(updatedUser);
            onClose();
          }}
        />
      </div>
    </div>
  );
}

export default AvatarUploadModal;