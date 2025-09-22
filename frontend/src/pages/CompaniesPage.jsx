























import React from 'react';
import Filters from '../components/common/Filters';
import CompanyTable from '../components/CompanyTable/CompanyTable';
import { useCompanyController } from '../controllers/useCompanyController';

const CompaniesPage = () => {
  const { companies, filters, setFilters, loading, error } = useCompanyController();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 sm:mb-8 text-gray-900 text-center sm:text-left">
        Companies
      </h1>

      <Filters filters={filters} setFilters={setFilters} />

      <div className="mt-6 sm:mt-8 min-h-[200px] flex items-center justify-center">
        {loading && (
          <p className="text-blue-600 text-lg sm:text-xl font-semibold animate-pulse text-center">
            Loading companies...
          </p>
        )}
        {error && (
          <p className="text-red-600 text-lg sm:text-xl font-semibold text-center">
            {error}
          </p>
        )}
        {!loading && !error && companies.length === 0 && (
          <p className="text-gray-500 text-lg sm:text-xl text-center">No companies available.</p>
        )}
      </div>

      {!loading && !error && companies.length > 0 && (
        <div className="overflow-x-auto mt-6 sm:mt-8">
          <CompanyTable companies={companies} />
        </div>
      )}
    </div>
  );
};

export default CompaniesPage;
