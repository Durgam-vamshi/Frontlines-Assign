import React, { useEffect, useState } from 'react';
import { fetchCompanies } from '../utils/companyService';

const Filters = ({ filters, setFilters }) => {
  const [dynamicIndustryOptions, setDynamicIndustryOptions] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFilters({ search: "", industry: "" });
  };

  // Shuffle function
  const shuffleArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // Fetch unique industries from backend and set dynamic options
  useEffect(() => {
    const loadIndustries = async () => {
      try {
        const response = await fetchCompanies();
        const companies = response.data;

        const uniqueIndustries = [...new Set(companies.map(c => c.industry))];
        const options = uniqueIndustries.map(ind => ({ label: ind, value: ind }));

        // Shuffle options (except "All Industries")
        const shuffledOptions = shuffleArray(options);

        setDynamicIndustryOptions([{ label: "All Industries", value: "" }, ...shuffledOptions]);
      } catch (err) {
        console.error("Failed to fetch industries:", err);
      }
    };

    loadIndustries();
  }, []);

  const industryOptions = shuffleArray([
    { label: "All Industries", value: "" },
    { label: "Technology", value: "Technology" },
    { label: "Finance", value: "Finance" },
    { label: "Renewable Energy", value: "Renewable Energy" },
    { label: "Healthcare", value: "Healthcare" },
    { label: "Education", value: "Education" },
  ]);

  return (
  

<div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 items-start sm:items-end mb-6">
  {/* Industry Dropdown */}
  <div className="w-full sm:w-48">
    <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
      Industry
    </label>
    <select
      name="industry"
      id="industry"
      value={filters.industry}
      onChange={handleChange}
      className="block w-full sm:w-48 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
    >
      {(dynamicIndustryOptions.length > 0 ? dynamicIndustryOptions : industryOptions).map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  </div>

  {/* Global Search Input */}
  <div className="w-full sm:w-72">
    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
      Search All Fields
    </label>
    <input
      type="text"
      name="search"
      id="search"
      value={filters.search}
      onChange={handleChange}
      placeholder="e.g. Acme, New York, 2015, 100-500"
      className="block w-full sm:w-72 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
  </div>

  {/* Clear Filters Button */}
  <div className="w-full sm:w-auto">
    <button
      onClick={handleClear}
      className="w-full sm:w-auto bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-md shadow-sm hover:bg-gray-400 dark:hover:bg-gray-600"
    >
      Clear Filters
    </button>
  </div>
</div>









  );
};

export default Filters;
