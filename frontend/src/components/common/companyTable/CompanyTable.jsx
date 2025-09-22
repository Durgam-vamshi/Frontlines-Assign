
import React from "react";
import { Edit, Trash } from "lucide-react";

const CompanyTable = ({ companies, onEdit, onDelete, darkMode }) => {
  if (!companies || companies.length === 0) {
    return (
      <div className={`text-center mt-10 text-lg sm:text-xl ${darkMode ? "text-gray-300" : "text-gray-500"}`}>
        🚫 No companies found.
      </div>
    );
  }

  return (
    <div className="mt-10 max-w-full sm:max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
      <div
        className={`overflow-x-auto rounded-xl shadow-2xl border ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}
      >
        <table className={`min-w-[700px] sm:min-w-full text-sm sm:text-base text-left ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
          <thead
            className={`sticky top-0 z-10 shadow-sm ${darkMode
                ? "bg-gray-700 text-white"
                : "bg-gradient-to-r from-indigo-100 via-blue-100 to-cyan-100 text-gray-700"
              }`}
          >
            <tr>
              <th className="px-3 sm:px-6 py-3 sm:py-4 font-bold uppercase tracking-wider whitespace-nowrap">
                🏢 Company
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 font-bold uppercase tracking-wider whitespace-nowrap">
                🏭 Industry
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 font-bold uppercase tracking-wider whitespace-nowrap">
                📍 Location
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 font-bold uppercase tracking-wider whitespace-nowrap">
                👥 Size
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 font-bold uppercase tracking-wider whitespace-nowrap">
                🗓️ Founded
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 font-bold uppercase tracking-wider whitespace-nowrap text-center">
                ⚙️ Actions
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y ${darkMode ? "divide-gray-600" : "divide-gray-100"}`}>
            {companies.map((company, index) => (
              <tr
                key={company._id}
                className={`transition-colors duration-200 ${darkMode
                    ? index % 2 === 0
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-gray-700 hover:bg-gray-600"
                    : index % 2 === 0
                      ? "bg-white hover:bg-blue-50"
                      : "bg-gray-50 hover:bg-blue-50"
                  }`}
              >
                <td className="px-3 sm:px-6 py-2 sm:py-4 font-medium whitespace-nowrap">{company.name}</td>
                <td className="px-3 sm:px-6 py-2 sm:py-4 whitespace-nowrap">{company.industry || "—"}</td>
                <td className="px-3 sm:px-6 py-2 sm:py-4 whitespace-nowrap">{company.location || "—"}</td>
                <td className="px-3 sm:px-6 py-2 sm:py-4 whitespace-nowrap">{company.size || "—"}</td>
                <td className="px-3 sm:px-6 py-2 sm:py-4 whitespace-nowrap">{company.founded || "—"}</td>
                <td className="px-3 sm:px-6 py-2 sm:py-4 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center gap-2 sm:gap-4">
                    <button
                      onClick={() => onEdit?.(company)}
                      className={`transition ${darkMode ? "text-blue-400 hover:text-blue-200" : "text-blue-600 hover:text-blue-800"}`}
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => onDelete?.(company._id)}
                      className={`transition ${darkMode ? "text-red-400 hover:text-red-200" : "text-red-600 hover:text-red-800"}`}
                      title="Delete"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompanyTable;
