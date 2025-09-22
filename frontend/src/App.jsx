



import React, { useState } from "react";
import CompanyTable from "./components/common/companyTable/CompanyTable";
import Filters from "./Filters/Filters";
import useCompanyController from "./components/hooks/useCompanyController";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../slice/themeSlice";
import { Sun, Moon } from "lucide-react";
import { updateCompany, deleteCompany } from "./utils/companyService";
import EditCompanyModal from "./utils/EditModal";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const { companies, filters, setFilters, loading, error, setCompanies } = useCompanyController();
  const darkMode = useSelector((state) => state.theme.darkMode);
  const dispatch = useDispatch();

  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleEdit = (company) => {
    setSelectedCompany(company);
    setModalOpen(true);
  };

  const handleSave = async (updatedData) => {
    try {
      const { data } = await updateCompany(selectedCompany._id, updatedData);
      setCompanies((prev) =>
        prev.map((c) => (c._id === data._id ? data : c))
      );
      setModalOpen(false);
      toast.success("Company updated successfully!", {
        theme: darkMode ? "dark" : "light",
      });
    } catch (err) {
      toast.error("❌ Update failed!", {
        theme: darkMode ? "dark" : "light",
      });
    }
  };

  const handleDelete = (id) => {
    toast.info(
      <div>
        <p>Are you sure you want to delete?</p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center mt-2">
          <button
            onClick={async () => {
              try {
                await deleteCompany(id);
                setCompanies((prev) => prev.filter((c) => c._id !== id));
                toast.dismiss();
                toast.success("🗑️ Company deleted!", {
                  theme: darkMode ? "dark" : "light",
                });
              } catch (err) {
                toast.dismiss();
                toast.error(err.response?.data?.message || "❌ Delete failed!", {
                  theme: darkMode ? "dark" : "light",
                });
              }
            }}
            className="w-full sm:w-auto bg-red-500 text-white px-3 py-1 rounded-md"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="w-full sm:w-auto bg-gray-300 dark:bg-gray-600 px-3 py-1 rounded-md"
          >
            Cancel
          </button>
        </div>
      </div>,
      {
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        theme: darkMode ? "dark" : "light",
        style: { display: "flex", alignItems: "flex-start" },
      }
    );
  };

  return (
    <div
      className={`min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

        {/* Header + Theme Toggle */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 sm:gap-0">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-center sm:text-left">
            Company Directory
          </h1>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Filters */}
        <Filters filters={filters} setFilters={setFilters} />

        {/* Loading State */}
        {loading && (
          <div className="text-center mt-6 sm:mt-10">
            <span className="text-blue-500 font-semibold text-lg sm:text-xl animate-pulse">
              Loading companies...
            </span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 dark:bg-red-800 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-200 p-4 rounded-md mt-6 max-w-xl mx-auto text-center text-sm sm:text-base">
            <p>
              <strong>Error:</strong> {error}
            </p>
          </div>
        )}

        {/* Company Table or No Data Message */}
        {!loading && !error && companies.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 mt-8 sm:mt-12 text-lg sm:text-xl">
            No companies found.
          </p>
        )}
        {!loading && !error && companies.length > 0 && (
          <div className="mt-6 sm:mt-8">
            <CompanyTable
              companies={companies}
              darkMode={darkMode}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        )}

        {/* Edit Modal */}
        <EditCompanyModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          company={selectedCompany}
        />
      </div>

      <ToastContainer position="top-right" />
    </div>
  );
};

export default App;
