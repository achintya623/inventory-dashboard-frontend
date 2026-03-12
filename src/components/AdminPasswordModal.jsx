import { useState } from "react";
import { unlockAdmin } from "../utils/AdminAuth";

export default function AdminPasswordModal({ onSuccess, onCancel }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleConfirm = () => {
    if (!password) {
      setError("Enter admin password");
      return;
    }

    if (password !== import.meta.env.VITE_ADMIN_PASSWORD) {
      setError("Incorrect password");
      return;
    }

    unlockAdmin();

    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[380px] rounded-2xl shadow-xl p-6">
        <h2 className="text-lg font-semibold mb-3">Admin Authorization</h2>

        <p className="text-gray-600 mb-4">Enter admin password to continue</p>

        <input
          type="password"
          placeholder="Admin password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          className="border border-gray-200 p-3 rounded-lg w-full"
        />

        {error && <div className="text-red-500 text-sm mt-2">{error}</div>}

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-100 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
