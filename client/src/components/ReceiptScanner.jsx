import { useState } from "react";
import Tesseract from "tesseract.js";
import toast from "react-hot-toast";
import { scanReceipt } from "../services/api";

function ReceiptScanner({ setForm }) {
  const [loading, setLoading] = useState(false);

  const handleScan = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setLoading(true);

    try {
      // OCR
      const {
        data: { text },
      } = await Tesseract.recognize(file, "eng");

      // Gemini
      const res = await scanReceipt(text);

      const receipt = res.data;

      setForm((prev) => ({
        ...prev,
        title: receipt.title || "",
        amount: receipt.amount || "",
        category: receipt.category || "Other",
        date: receipt.date || "",
        note: receipt.note || "",
      }));

      toast.success("Receipt scanned successfully");
    } catch (error) {
      console.error(error);

      toast.error("Unable to scan receipt");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6">

      <label className="block font-medium mb-2">
        Upload Receipt
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleScan}
        className="w-full border rounded-lg p-2"
      />

      {loading && (
        <p className="text-sm text-slate-500 mt-3">
          Reading receipt and extracting details...
        </p>
      )}

    </div>
  );
}

export default ReceiptScanner;