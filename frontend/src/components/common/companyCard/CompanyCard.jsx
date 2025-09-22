



















import React from 'react';

const CompanyCard = ({ company, darkMode }) => {
  return (
    <div
      className={`w-full sm:w-80 rounded-xl shadow-lg p-4 sm:p-6 border hover:shadow-xl transition-shadow duration-300 ease-in-out
        ${darkMode 
          ? "bg-gray-800 border-gray-700 text-gray-200" 
          : "bg-white border-gray-200 text-gray-800"}`
      }
    >
      <h2 className="text-lg sm:text-xl font-bold mb-2 truncate">{company.name || 'Unnamed Company'}</h2>
      <p className={`text-sm sm:text-base mb-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
        🏭 <span className="font-medium">{company.industry || '—'}</span>
      </p>
      <p className={`text-sm sm:text-base mb-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
        📍 <span className="font-medium">{company.location || '—'}</span>
      </p>
      <p className={`text-sm sm:text-base mb-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
        👥 <span className="font-medium">{company.size || '—'} employees</span>
      </p>
      <p className={`text-sm sm:text-base ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
        🗓️ <span className="font-medium">Founded: {company.founded || '—'}</span>
      </p>
    </div>
  );
};

export default CompanyCard;
