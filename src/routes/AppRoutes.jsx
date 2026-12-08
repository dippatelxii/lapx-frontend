import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../pages/HomePage';
import SearchPage from '../pages/SearchPage';
import BrowsePage from '../pages/BrowsePage';
import LaptopDetailPage from '../pages/LaptopDetailPage';
import ComparePage from '../pages/ComparePage';
import WishlistPage from '../pages/WishlistPage';
import HistoryPage from '../pages/HistoryPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import NotFoundPage from '../pages/NotFoundPage';
import ToolsPage from '../pages/ToolsPage';
import DealsPage from '../deals/DealsApp';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/laptops" element={<BrowsePage />} />
      <Route path="/laptops/:id" element={<LaptopDetailPage />} />
      <Route path="/compare" element={<ComparePage />} />
      <Route path="/tools" element={<ToolsPage />} />
      <Route path="/deals" element={<DealsPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
