import { useState } from "react";
import Tesseract from "tesseract.js";
import toast from "react-hot-toast";
import { scanReceipt } from "../services/api";

const ALLOWED_CATEGORIES = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Other",
];

function normalizeDateInput(rawDate) {
  if (!rawDate) return "";
  const trimmed = String(rawDate).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }
  const dmy = trimmed.match(/^(\d{2})[/-](\d{2})[/-](\d{4})$/);
  if (dmy) {
    return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  }
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().substring(0, 10);
  }
  return "";
}

function ReceiptScanner({ setForm }) {
  const [loading, setLoading] = useState(false);

  const handleScan = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setLoading(true);

    try {
      const {
        data: { text },
      } = await Tesseract.recognize(file, "eng");

      const res = await scanReceipt(text);
      const receipt = res.data || {};
      const validCategory = ALLOWED_CATEGORIES.includes(receipt.category)
        ? receipt.category
        : "Other";

      setForm((prev) => ({
        ...prev,
        title: receipt.title || prev.title || "",
        amount: receipt.amount || prev.amount || "",
        category: validCategory,
        date: normalizeDateInput(receipt.date) || prev.date || "",
        note: receipt.note || prev.note || "",
      }));

      toast.success("Receipt scanned successfully");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Unable to scan receipt"
      );
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="mb-6">
      <label className="block font-medium mb-2 text-slate-700 dark:text-slate-200">
        Upload Receipt
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleScan}
        disabled={loading}
        className="w-full border rounded-lg p-2"
      />

      {loading && (
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
          Reading receipt and extracting details...
        </p>
      )}
    </div>
  );
}

export default ReceiptScanner;
