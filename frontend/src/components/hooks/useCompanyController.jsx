import { useState, useEffect } from 'react';
import { fetchCompanies } from '../../apis/CompanyService';

const useCompanyController = () => {
  const [companies, setCompanies] = useState([]);
  const [filters, setFilters] = useState({ search: '', location: '', industry: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCompanies(filters);
      setCompanies(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCompanies();
  }, [filters]);

  
  return { 
    companies, 
    setCompanies,   
    filters, 
    setFilters, 
    loading, 
    error, 
    loadCompanies  
  };
};

export default useCompanyController;





