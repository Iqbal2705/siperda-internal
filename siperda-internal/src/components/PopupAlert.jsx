import { FiCheckCircle, FiXCircle } from "react-icons/fi";

function PopupAlert({ open, type, title, message }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div
        className={`w-[360px] rounded-2xl shadow-2xl p-6 text-center border
        ${
          type === "success"
            ? "bg-green-50 border-green-400"
            : "bg-red-50 border-red-400"
        }`}
      >
        <div className="flex justify-center mb-3">
          {type === "success" ? (
            <FiCheckCircle className="text-6xl text-green-500" />
          ) : (
            <FiXCircle className="text-6xl text-red-500" />
          )}
        </div>

        <h2
          className={`text-2xl font-bold ${
            type === "success" ? "text-green-700" : "text-red-700"
          }`}
        >
          {title}
        </h2>

        <p className="mt-2 text-gray-700">{message}</p>
      </div>
    </div>
  );
}

export default PopupAlert;
