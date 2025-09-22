

// src/components/common/EditCompanyModal.jsx
import React, { useState, useEffect } from "react";

const EditCompanyModal = ({ isOpen, onClose, onSave, company }) => {
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    location: "",
    size: "",
    founded: "",
  });

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || "",
        industry: company.industry || "",
        location: company.location || "",
        size: company.size || "",
        founded: company.founded || "",
      });
    }
  }, [company]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 sm:p-6">
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-xl w-full max-w-md sm:max-w-lg">
        <h2 className="text-lg sm:text-xl font-bold mb-4 text-center sm:text-left">
          Edit Company
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {["name", "industry", "location", "size", "founded"].map((field) => (
            <input
              key={field}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="w-full p-2 sm:p-3 border rounded-md text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ))}
          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCompanyModal;
