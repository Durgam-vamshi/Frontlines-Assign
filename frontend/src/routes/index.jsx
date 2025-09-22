import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CompaniesPage from '../pages/CompaniesPage';

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/" element={<CompaniesPage />} />
    </Routes>
  </Router>
);

export default AppRoutes;
