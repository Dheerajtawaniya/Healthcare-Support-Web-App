import { useState } from "react";
import { analyzeHealthRequest } from "../aiService/aiService";

export default function PatientSupportForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    city: "",
    type: "",
    description: "",
    contact: "",
  });

  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await analyzeHealthRequest(formData.description);
      setAiResult(result);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F9F9] p-6">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center text-[#0A4D68] mb-6">
          🩺 Patient Support Request
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Full Name" onChange={handleChange} required className="input"/>
          <input name="age" placeholder="Age" type="number" onChange={handleChange} required className="input"/>
          <input name="city" placeholder="City" onChange={handleChange} required className="input"/>
          <textarea name="description" placeholder="Describe the problem..." rows="4" onChange={handleChange} required className="input"></textarea>
          <input name="contact" placeholder="Contact Number" onChange={handleChange} required className="input"/>

          <button className="w-full bg-[#2BB673] text-white py-3 rounded-lg">
            {loading ? "Analyzing..." : "Submit Request"}
          </button>
        </form>

        {aiResult && (
          <div className="mt-6 bg-green-100 p-4 rounded-lg">
            <p><strong>Category:</strong> {aiResult.category}</p>
            <p><strong>Summary:</strong> {aiResult.summary}</p>
            <p><strong>Priority:</strong> {aiResult.priority}</p>
          </div>
        )}
      </div>
    </div>
  );
}
