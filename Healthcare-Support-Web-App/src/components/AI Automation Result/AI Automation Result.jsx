export default function AIAutomationResult({ result }) {
  if (!result) return null;

  return (
    <div className="mt-6 bg-green-100 border border-green-300 p-5 rounded-xl shadow-md">
      <h3 className="text-lg font-bold text-green-800 mb-2">
        AI Analysis Result
      </h3>

      <p className="text-gray-700">
        <strong>Category:</strong> {result.category}
      </p>

      <p className="text-gray-700">
        <strong>Summary:</strong> {result.summary}
      </p>

      <p className="text-gray-700">
        <strong>Priority:</strong>{" "}
        <span
          className={`font-semibold ${
            result.priority === "High"
              ? "text-red-600"
              : result.priority === "Medium"
              ? "text-yellow-600"
              : "text-green-600"
          }`}
        >
          {result.priority}
        </span>
      </p>
    </div>
  );
}
