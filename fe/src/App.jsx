import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './components/public/PublicLayout';
import Landing from './components/public/Landing';
import Login from './components/public/Login';
import Register from './components/public/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import AdminInventory from './components/admin/AdminInventory';
import AdminAddProduct from './components/admin/AdminAddProduct';
import AdminOrders from './components/admin/AdminOrders';
import CustomerLayout from './components/customer/CustomerLayout';
import CustomerShop from './components/customer/CustomerShop';
import CustomerOrders from './components/customer/CustomerOrders';
import Profile from './components/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Admin Protected Nested Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminInventory />} />
          <Route path="add" element={<AdminAddProduct />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Customer Protected Nested Routes */}
        <Route
          path="/customer"
          element={
            <ProtectedRoute>
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<CustomerShop />} />
          <Route path="orders" element={<CustomerOrders />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
